/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { StrictInputType } from 'storybook/internal/csf'

import { ChevronDownIcon } from '@amsterdam/design-system-react-icons'
import { describe, expect, it } from 'vitest'

import { fixtureValuesFor, HEADING_SAMPLE, NUMBER_SAMPLE, STRING_SAMPLE } from './variantFixtures'

const argType = (overrides: { name: string } & Partial<StrictInputType>): StrictInputType => ({ ...overrides })

describe('fixtureValuesFor', () => {
  it('returns the icon as a single value for an icon prop', () => {
    expect(fixtureValuesFor(argType({ name: 'icon' }))).toEqual({ hasIcon: null, values: [ChevronDownIcon] })
  })

  it('attaches the icon fixture for iconBefore', () => {
    expect(fixtureValuesFor(argType({ name: 'iconBefore' }))).toEqual({
      hasIcon: { icon: ChevronDownIcon },
      values: [true],
    })
  })

  it('returns three sample image URLs for an imageSrc prop', () => {
    const result = fixtureValuesFor(argType({ name: 'imageSrc' }))
    expect(result?.values).toHaveLength(3)
    expect(result?.values[0]).toMatch(/^https:\/\/picsum\.photos\//)
  })

  it('returns the Amsterdam heading sample for a heading prop', () => {
    expect(fixtureValuesFor(argType({ name: 'heading' }))).toEqual({
      hasIcon: null,
      values: [HEADING_SAMPLE],
    })
  })

  it('merges an enum with the fixture of its prop name', () => {
    const result = fixtureValuesFor(argType({ name: 'heading', type: { name: 'enum', value: ['b', 'a'] } }))
    expect(result).toEqual({ hasIcon: null, values: [HEADING_SAMPLE, 'a', 'b'] })
  })

  it('merges a nullable enum with the fixture of its prop name, dropping null', () => {
    const result = fixtureValuesFor(argType({ name: 'heading', type: { name: 'enum', value: ['b', null, 'a'] } }))
    expect(result).toEqual({ hasIcon: null, values: [HEADING_SAMPLE, 'a', 'b'] })
  })

  it('has no fixture for a color prop, whose default the baseline already shows', () => {
    expect(fixtureValuesFor(argType({ name: 'color' }))).toBeUndefined()
    expect(
      fixtureValuesFor(argType({ name: 'color', type: { name: 'enum', value: ['inverse', 'contrast'] } })),
    ).toBeUndefined()
  })

  it('returns the number sample for a number-typed prop without a name match', () => {
    expect(fixtureValuesFor(argType({ name: 'count', type: { name: 'number' } }))).toEqual({
      hasIcon: null,
      values: [NUMBER_SAMPLE],
    })
  })

  it('returns the string sample for a string-typed prop without a name match', () => {
    expect(fixtureValuesFor(argType({ name: 'label', type: { name: 'string' } }))).toEqual({
      hasIcon: null,
      values: [STRING_SAMPLE],
    })
  })

  it('returns undefined for props that have neither a name match nor a primitive type', () => {
    expect(fixtureValuesFor(argType({ name: 'onClick', type: { name: 'function' } }))).toBeUndefined()
  })

  it('returns the string sample for a string | number union prop', () => {
    expect(
      fixtureValuesFor(
        argType({ name: 'label', type: { name: 'union', value: [{ name: 'string' }, { name: 'number' }] } }),
      ),
    ).toEqual({ hasIcon: null, values: [STRING_SAMPLE] })
  })

  it('returns the number sample for a number-only union prop', () => {
    expect(
      fixtureValuesFor(
        argType({ name: 'count', type: { name: 'union', value: [{ name: 'number' }, { name: 'symbol' }] } }),
      ),
    ).toEqual({ hasIcon: null, values: [NUMBER_SAMPLE] })
  })

  it('returns undefined for a union with no string or number members', () => {
    expect(
      fixtureValuesFor(
        argType({ name: 'mystery', type: { name: 'union', value: [{ name: 'function' }, { name: 'symbol' }] } }),
      ),
    ).toBeUndefined()
  })

  it('returns the string sample for an SBOtherType whose raw value mentions "string" (e.g. "string | number")', () => {
    expect(fixtureValuesFor(argType({ name: 'label', type: { name: 'other', value: 'string | number' } }))).toEqual({
      hasIcon: null,
      values: [STRING_SAMPLE],
    })
  })

  it('returns the number sample for an SBOtherType whose raw value mentions "number" but not "string"', () => {
    expect(fixtureValuesFor(argType({ name: 'count', type: { name: 'other', value: 'number | bigint' } }))).toEqual({
      hasIcon: null,
      values: [NUMBER_SAMPLE],
    })
  })

  it('returns undefined for an SBOtherType that mentions neither (e.g. "ReactNode")', () => {
    expect(fixtureValuesFor(argType({ name: 'content', type: { name: 'other', value: 'ReactNode' } }))).toBeUndefined()
  })
})
