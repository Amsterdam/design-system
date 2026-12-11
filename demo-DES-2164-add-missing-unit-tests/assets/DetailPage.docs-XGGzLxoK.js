import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,b as n,c as r,f as i,g as a,m as o,y as s}from"./iframe-BaTqdczo.js";import{n as c,t as l}from"./PageAnatomy-dvIqgrVN.js";import{n as u,t as d}from"./DetailPage.stories-DZHlbvj5.js";var f;function p(){return(p=e((()=>{f=[[{height:`title`,label:`Breadcrumb and title`},{height:`panel`,label:`Table of contents`},{height:`card`,label:`Sources`},{height:`body`,label:`Details`},{height:`body`,label:`Table`},{height:`panel`,label:`Map`}]]})))()}function m(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...n(),...e.components};return(0,g.jsxs)(g.Fragment,{children:[`
`,`
`,`
`,`
`,(0,g.jsx)(i,{of:d}),`
`,(0,g.jsx)(o,{}),`
`,(0,g.jsx)(r,{of:d}),`
`,(0,g.jsx)(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,(0,g.jsx)(t.p,{children:`This schematic shows the default sections for this page type and how the grids and vertical space work.`}),`
`,(0,g.jsx)(l,{labels:f,menu:!0,mode:`compact`,of:d}),`
`,(0,g.jsx)(t.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,(0,g.jsx)(t.h3,{id:`when-to-use`,children:`When to use`}),`
`,(0,g.jsx)(t.p,{children:`Use this page to show one object, case, or person from a larger set, with the details a user needs to check or change it.`}),`
`,(0,g.jsx)(t.h3,{id:`when-not-to-use`,children:`When not to use`}),`
`,(0,g.jsxs)(t.p,{children:[`Use the `,(0,g.jsx)(t.a,{href:`/docs/pages-internal-table-page--docs`,children:`Table Page`}),` to work through many records at once.
Link each row of that table to a page like this one.`]}),`
`,(0,g.jsx)(t.h2,{id:`structure`,children:`Structure`}),`
`,(0,g.jsx)(t.h3,{id:`put-the-actions-beside-the-title`,children:`Put the actions beside the title`}),`
`,(0,g.jsxs)(t.p,{children:[`Place the actions that apply to the whole record in an `,(0,g.jsx)(t.a,{href:`/docs/components-layout-action-group--docs`,children:`Action Group`}),` beside the page title.
Put both in a `,(0,g.jsx)(t.a,{href:`/docs/components-layout-row--docs`,children:`Row`}),` with `,(0,g.jsx)(t.code,{children:`wrap`}),`, so the actions move below the title when the window is too narrow for both.`]}),`
`,(0,g.jsx)(t.h3,{id:`give-each-kind-of-information-a-section`,children:`Give each kind of information a section`}),`
`,(0,g.jsx)(t.p,{children:`Start a section with a level 2 heading for each kind of information, such as the details, the history and the location.`}),`
`,(0,g.jsxs)(t.p,{children:[`On a long page, you can link those headings from a `,(0,g.jsx)(t.a,{href:`/docs/components-navigation-table-of-contents--docs`,children:`Table of Contents`}),` in the side column, so a user can jump to the one they need.
It is optional.`]}),`
`,(0,g.jsxs)(t.p,{children:[`Show the details as a `,(0,g.jsx)(t.a,{href:`/docs/components-containers-data-list--docs`,children:`Data List`}),`, which pairs each term with its value.
Show events over time in a `,(0,g.jsx)(t.a,{href:`/docs/components-containers-table--docs`,children:`Table`}),`, with the date as the header of each row.`]}),`
`,(0,g.jsx)(t.h3,{id:`keep-the-two-columns-apart`,children:`Keep the two columns apart`}),`
`,(0,g.jsxs)(t.p,{children:[`Give the content and the side column a `,(0,g.jsx)(t.a,{href:`/docs/components-layout-grid--docs#subgrid`,children:`Grid Subgrid`}),` each, so a tall section in one does not push the other down.
Put the side column first in the source, so it sits above the content on narrow screens.
Then give the content a `,(0,g.jsx)(t.code,{children:`rowStart`}),` of 2 on medium and wide screens, to move it up beside the side column.`]}),`
`,(0,g.jsx)(t.h3,{id:`add-a-map`,children:`Add a map`}),`
`,(0,g.jsx)(t.p,{children:`Where the location matters, you can add a map.
It is optional.`}),`
`,(0,g.jsxs)(t.p,{children:[`The design system has no map of its own.
This example is based on the `,(0,g.jsx)(t.a,{href:`https://maps.developers.amsterdam/`,rel:`nofollow`,children:`map documentation of the City`}),`, and uses `,(0,g.jsx)(t.a,{href:`https://leafletjs.com/`,rel:`nofollow`,children:`Leaflet`}),` with the topographic tiles of the City.
Switch off zooming with the scroll wheel, so scrolling the page does not zoom the map, and add buttons to zoom in and out instead.`]}),`
`,(0,g.jsx)(t.h2,{id:`layout-and-spacing`,children:`Layout and spacing`}),`
`,(0,g.jsx)(t.p,{children:`The content takes 5 of 8 columns on medium screens and 8 of 12 on wide ones, and the side column takes the rest.
Give a Table a cell wider than a column of reading text, as the content column does here.`}),`
`,(0,g.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,g.jsx)(t.p,{children:`Give the headings in the side column level 2, so none of them nests under another.
Give them the size of a level 3, as a Table of Contents does with its own level 2 heading.`}),`
`,(0,g.jsxs)(t.p,{children:[`A Table takes its accessible name from its Caption, so keep the Caption even where a heading above already names the section.
Mark the first cell of each row with `,(0,g.jsx)(t.code,{children:`scope="row"`}),`, so screen readers treat it as the header of the other cells in that row.`]}),`
`,(0,g.jsxs)(t.p,{children:[`If you add a map, give its region an accessible name, because a region without one is not listed as a landmark.
Name it after the heading above it, with `,(0,g.jsx)(t.code,{children:`aria-labelledby`}),`.
The zoom buttons show only an icon, and their text stays available to screen readers as their accessible name.`]}),`
`,(0,g.jsx)(t.h2,{id:`see-also`,children:`See also`}),`
`,(0,g.jsxs)(t.ul,{children:[`
`,(0,g.jsxs)(t.li,{children:[(0,g.jsx)(t.a,{href:`/docs/pages-internal-table-page--docs`,children:`Table Page`}),` – lists many records and links to a page like this one for each.`]}),`
`,(0,g.jsxs)(t.li,{children:[(0,g.jsx)(t.a,{href:`/docs/components-containers-data-list--docs`,children:`Data List`}),` – pairs each term with its value.`]}),`
`,(0,g.jsxs)(t.li,{children:[(0,g.jsx)(t.a,{href:`/docs/components-navigation-table-of-contents--docs`,children:`Table of Contents`}),` – links to the sections of a long page.`]}),`
`,(0,g.jsxs)(t.li,{children:[(0,g.jsx)(t.a,{href:`/docs/components-layout-grid--docs`,children:`Grid`}),` – places the two columns and keeps them apart.`]}),`
`]})]})}function h(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,g.jsx)(t,{...e,children:(0,g.jsx)(m,{...e})}):m(e)}var g;function _(){return(_=e((()=>{g=t(),s(),a(),c(),p(),u()})))()}_();export{h as default};