/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { Feature, FeatureCollection, GeoJsonProperties, Geometry } from 'geojson'
import type { Map as LeafletMap } from 'leaflet'
import type { PropsWithChildren } from 'react'

import isChromatic from 'chromatic/isChromatic'
import L from 'leaflet'
import { useEffect, useRef, useState } from 'react'

import { getCrsRd } from './getCrsRd'
import { MapContext } from './MapContext'

import 'leaflet/dist/leaflet.css'

type MapProviderProps = PropsWithChildren<{
  readonly geoJson: FeatureCollection<Geometry, GeoJsonProperties>
  readonly scrollWheelZoom: boolean
}>

const isLandmarkFeature = (feature?: Feature<Geometry, GeoJsonProperties> | null) =>
  feature?.properties?.['kind'] === 'landmark'

const getFeatureName = (feature?: Feature<Geometry, GeoJsonProperties> | null) => {
  const value = feature?.properties?.['name']

  return typeof value === 'string' ? value : undefined
}

export const MapProvider = ({ children, geoJson, scrollWheelZoom }: MapProviderProps) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const initialScrollWheelZoomRef = useRef(scrollWheelZoom)
  const [mapInstance, setMapInstance] = useState<LeafletMap | null>(null)

  useEffect(() => {
    if (containerRef.current === null) {
      return undefined
    }

    const map = new L.Map(containerRef.current, {
      crs: getCrsRd(L),
      maxBounds: [
        [52.25168, 4.64034],
        [52.50536, 5.10737],
      ],
      maxZoom: 16,
      minZoom: 7,
      scrollWheelZoom: initialScrollWheelZoomRef.current,
      zoomControl: false,
      zoomSnap: 0.25,
    })

    map.attributionControl.setPrefix(false)

    const layer = L.geoJSON(geoJson, {
      onEachFeature: (feature, featureLayer) => {
        const name = getFeatureName(feature)

        if (name) {
          featureLayer.bindTooltip(name)
        }
      },
      pointToLayer: (feature, latLng) =>
        L.marker(latLng, {
          title: getFeatureName(feature),
          icon: L.divIcon({
            className: '_ams-object-information-map__landmark-marker',
            html: '<span aria-hidden="true" class="_ams-object-information-map__landmark-pin"></span>',
          }),
        }),
      style: (feature) => ({
        className: isLandmarkFeature(feature) ? '' : '_ams-object-information-map__geometry',
      }),
    })

    const bounds = layer.getBounds()

    // Set the view before adding the tiles, so the map loads only the tiles it shows.
    if (bounds.isValid()) {
      map.fitBounds(bounds.pad(0.1))
    } else {
      map.setView(L.latLng([52.370216, 4.895168]), 12)
    }

    layer.addTo(map)

    // Chromatic captures every Pages story, so remote tiles that load late or change would report differences
    // that aren’t regressions. It gets the map without them; everywhere else shows the tiles.
    if (!isChromatic()) {
      L.tileLayer('https://{s}.data.amsterdam.nl/topo_rd/{z}/{x}/{y}.png', {
        attribution: '',
        subdomains: ['t1', 't2', 't3', 't4'],
        tms: true,
      }).addTo(map)
    }

    setMapInstance(map)

    requestAnimationFrame(() => {
      map.invalidateSize()
    })

    return () => {
      setMapInstance(null)
      map.remove()
    }
  }, [geoJson])

  useEffect(() => {
    if (mapInstance === null) {
      return undefined
    }

    if (scrollWheelZoom) {
      mapInstance.scrollWheelZoom.enable()

      return undefined
    }

    mapInstance.scrollWheelZoom.disable()

    return undefined
  }, [mapInstance, scrollWheelZoom])

  return (
    <div className="_ams-object-information-map">
      <div
        aria-labelledby="locatie"
        className="_ams-object-information-map__container"
        ref={containerRef}
        role="region"
      />
      {mapInstance !== null ? <MapContext.Provider value={{ mapInstance }}>{children}</MapContext.Provider> : null}
    </div>
  )
}
