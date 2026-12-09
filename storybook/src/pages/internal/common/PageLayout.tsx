/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { HTMLAttributes, PropsWithChildren } from 'react'

import { Page, PageFooter, PageHeader, SkipLink } from '@amsterdam/design-system-react'
import { UserAccountIcon } from '@amsterdam/design-system-react-icons'
import { useId, useState } from 'react'

import { MenuWithItems } from './MenuWithItems'

type PageLayoutProps = PropsWithChildren<HTMLAttributes<HTMLDivElement>>

export const PageLayout = ({ children, ...restProps }: PageLayoutProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const menuId = useId()

  const handleMenuButtonClick = () => {
    setIsOpen((open) => !open)
  }

  return (
    // withMenu lays the Page out as a grid with a column for the Menu beside the header, the body and the footer.
    // The rules for those areas select direct children of the Page only, so each child below needs its own
    // ams-page__area class and none of them may be wrapped in another element.
    <Page {...restProps} withMenu>
      {/* Targets the id on the main element below, so the next Tab press continues past the header and the menu. */}
      <SkipLink className="ams-page__area--skip-link" href="#inhoud">
        Direct naar inhoud
      </SkipLink>
      <PageHeader
        // An internal application is not the City’s main website, so the header names it beside the logo.
        // That name also completes the hidden text of the logo link: ‘Ga naar de homepage van …’.
        brandName="Naam van de applicatie"
        // Below the wide breakpoint the short form replaces the full name.
        brandNameShort="NvdA"
        className="ams-page__area--header"
        menuItems={
          <>
            <PageHeader.MenuLink fixed href="#" icon={UserAccountIcon}>
              Inloggen
            </PageHeader.MenuLink>
            <PageHeader.MenuButton
              aria-controls={menuId}
              aria-expanded={isOpen}
              hideOnWideWindow
              onClick={handleMenuButtonClick}
            />
          </>
        }
        // This navigation and the Menu below both default to the accessible name ‘Hoofdmenu’, and a wide window
        // shows both of them. Give one of the two another name.
        navigationLabel="Menu"
      />
      <MenuWithItems className="ams-page__area--menu" id={menuId} inWideWindow open={isOpen} />
      {/* The main element lives here rather than in the templates: an area class only works on a direct child. */}
      <main className="ams-page__area--body" id="inhoud">
        {children}
      </main>
      <PageFooter className="ams-page__area--footer">
        <PageFooter.Menu>
          <PageFooter.MenuLink href="#">E-mail je vraag of feedback</PageFooter.MenuLink>
          <PageFooter.MenuLink href="#">Bekijk help en uitleg</PageFooter.MenuLink>
          <PageFooter.MenuLink href="#">Overzicht releases</PageFooter.MenuLink>
        </PageFooter.Menu>
      </PageFooter>
    </Page>
  )
}
