/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { MenuProps } from '@amsterdam/design-system-react'

import { Menu } from '@amsterdam/design-system-react'
import {
  BarChartFillIcon,
  DocumentsFillIcon,
  MonumentFillIcon,
  PieChartFillIcon,
  SettingsFillIcon,
} from '@amsterdam/design-system-react-icons'

export const DetailPageMenu = (props: MenuProps) => (
  <Menu {...props}>
    <Menu.Link href="#dashboard" icon={<PieChartFillIcon />}>
      Dashboard
    </Menu.Link>
    {/* The record on this page belongs to this section, so aria-current marks it as the current one. */}
    <Menu.Link aria-current="page" href="#erfgoed" icon={<MonumentFillIcon />}>
      Erfgoed
    </Menu.Link>
    <Menu.Link href="#rapportage" icon={<DocumentsFillIcon />}>
      Rapportages
    </Menu.Link>
    <Menu.Link href="#analyses" icon={<BarChartFillIcon />}>
      Analyses
    </Menu.Link>
    <Menu.Link href="#instellingen" icon={<SettingsFillIcon />}>
      Instellingen
    </Menu.Link>
  </Menu>
)
