import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t,d as n,f as r,i,m as a,n as o,u as s}from"./blocks-CFoVnZbo.js";import{t as c}from"./jsx-runtime-BG4KOiPz.js";import{i as l,r as u}from"./react-Bg8UoiFE.js";import{n as d,t as f}from"./DesignTokensTable-BqVwORKa.js";import{n as p,r as m,t as h}from"./Tabs.stories-Bm-YV5av.js";import{r as g,t as _}from"./TabsButton.stories-BmZ5VP7A.js";import{r as v,t as y}from"./TabsPanel.stories-Dcvo5EP0.js";var b,x;function S(){return(S=e((()=>{b={tabs:{gap:{$value:`{ams.space.m}`,$extensions:{"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}},list:{"box-shadow":{$type:`shadow`,$value:{inset:!0,offsetX:{value:0,unit:`rem`},offsetY:`{ams.border.width.negative.m}`,blur:{value:0,unit:`rem`},spread:{value:0,unit:`rem`},color:`{ams.color.separator}`}}},button:{color:{$value:`{ams.color.interactive.default}`,$extensions:{"nl.amsterdam.type":`color`}},cursor:{$value:`{ams.cursor.interactive}`,$extensions:{"nl.amsterdam.type":`cursor`}},"font-family":{$value:`{ams.typography.font-family}`,$extensions:{"nl.amsterdam.type":`fontFamily`}},"font-size":{$value:`{ams.typography.body-text.font-size}`,$extensions:{"nl.amsterdam.type":`fontSize`}},"font-weight":{$value:`{ams.typography.body-text.font-weight}`,$extensions:{"nl.amsterdam.type":`fontWeight`}},"line-height":{$value:`{ams.typography.body-text.line-height}`,$extensions:{"nl.amsterdam.subtype":`lineHeight`,"nl.amsterdam.type":`number`}},"outline-offset":{$value:`calc({ams.focus.outline-offset} * -1)`,$extensions:{"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}},"padding-block":{$value:`{ams.space.s}`,$extensions:{"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}},"padding-inline":{$value:`{ams.space.m}`,$extensions:{"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}},hover:{"box-shadow":{$type:`shadow`,$value:{inset:!0,offsetX:{value:0,unit:`rem`},offsetY:`{ams.border.width.negative.m}`,blur:{value:0,unit:`rem`},spread:{value:0,unit:`rem`},color:`currentColor`}},color:{$value:`{ams.color.interactive.hover}`,$extensions:{"nl.amsterdam.type":`color`}}},selected:{"box-shadow":{$type:`shadow`,$value:{inset:!0,offsetX:{value:0,unit:`rem`},offsetY:`{ams.border.width.negative.xl}`,blur:{value:0,unit:`rem`},spread:{value:0,unit:`rem`},color:`currentColor`}},"font-weight":{$value:`{ams.typography.body-text.bold.font-weight}`,$extensions:{"nl.amsterdam.type":`fontWeight`}}},disabled:{color:{$value:`{ams.color.interactive.disabled}`,$extensions:{"nl.amsterdam.type":`color`}},cursor:{$value:`{ams.cursor.disabled}`,$extensions:{"nl.amsterdam.type":`cursor`}}}}}},x={ams:b}})))()}function C(e){let a={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...l(),...e.components};return(0,T.jsxs)(T.Fragment,{children:[`
`,`
`,`
`,`
`,(0,T.jsx)(s,{of:p}),`
`,(0,T.jsx)(r,{}),`
`,(0,T.jsx)(t,{of:p}),`
`,(0,T.jsx)(n,{}),`
`,(0,T.jsx)(i,{}),`
`,(0,T.jsx)(a.h2,{id:`subcomponents`,children:`Subcomponents`}),`
`,(0,T.jsx)(a.p,{children:`The List groups the Buttons of all tabs; it has no props of its own and is visible in the example above.`}),`
`,(0,T.jsx)(a.h3,{id:`button`,children:`Button`}),`
`,(0,T.jsxs)(a.p,{children:[`Activates its tab.
Point the required `,(0,T.jsx)(a.code,{children:`aria-controls`}),` prop at the `,(0,T.jsx)(a.code,{children:`id`}),` of the corresponding Panel.`]}),`
`,(0,T.jsx)(o,{of:_}),`
`,(0,T.jsx)(i,{of:_}),`
`,(0,T.jsx)(a.h3,{id:`panel`,children:`Panel`}),`
`,(0,T.jsxs)(a.p,{children:[`Holds the content of a tab.
Its `,(0,T.jsx)(a.code,{children:`id`}),` connects it to the Button that controls it.`]}),`
`,(0,T.jsx)(o,{of:y}),`
`,(0,T.jsx)(i,{of:y}),`
`,(0,T.jsx)(a.h2,{id:`examples`,children:`Examples`}),`
`,(0,T.jsx)(a.h3,{id:`badges`,children:`Badges`}),`
`,(0,T.jsx)(a.p,{children:`Tabs can display badges to indicate additional information, such as the number of items or a status.`}),`
`,(0,T.jsx)(o,{of:h}),`
`,(0,T.jsx)(a.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,(0,T.jsx)(a.h3,{id:`when-to-use`,children:`When to use`}),`
`,(0,T.jsx)(a.p,{children:`Use Tabs to let related content fragments share a space on the current page.
Each tab has a button that shows its content in a panel.`}),`
`,(0,T.jsx)(a.p,{children:`The content of each tab must be usable independent of the others.`}),`
`,(0,T.jsx)(a.h3,{id:`when-not-to-use`,children:`When not to use`}),`
`,(0,T.jsxs)(a.p,{children:[`Do not use Tabs to toggle between large amounts of primary content.
That would come down to navigating between pages.
In this context, use `,(0,T.jsx)(a.a,{href:`/docs/components-navigation-tab-navigation--docs`,children:`Tab Navigation`}),` to offer the user the benefits of links.`]}),`
`,(0,T.jsx)(a.h3,{id:`how-to-use`,children:`How to use`}),`
`,(0,T.jsxs)(a.p,{children:[`Create a panel for each button.
Add an `,(0,T.jsx)(a.code,{children:`aria-controls`}),` attribute to each button and match its value to the `,(0,T.jsx)(a.code,{children:`id`}),` of the associated panel.`]}),`
`,(0,T.jsx)(a.h2,{id:`features`,children:`Features`}),`
`,(0,T.jsx)(a.h3,{id:`keyboard-navigation`,children:`Keyboard navigation`}),`
`,(0,T.jsxs)(a.table,{children:[(0,T.jsx)(a.thead,{children:(0,T.jsxs)(a.tr,{children:[(0,T.jsx)(a.th,{style:{textAlign:`left`},children:`Key`}),(0,T.jsx)(a.th,{style:{textAlign:`left`},children:`Behaviour`})]})}),(0,T.jsxs)(a.tbody,{children:[(0,T.jsxs)(a.tr,{children:[(0,T.jsx)(a.td,{style:{textAlign:`left`},children:`Enter or Space`}),(0,T.jsx)(a.td,{style:{textAlign:`left`},children:`Open or close the tab that has the focus`})]}),(0,T.jsxs)(a.tr,{children:[(0,T.jsx)(a.td,{style:{textAlign:`left`},children:`Tab`}),(0,T.jsx)(a.td,{style:{textAlign:`left`},children:`Go to the next element that can have focus`})]}),(0,T.jsxs)(a.tr,{children:[(0,T.jsx)(a.td,{style:{textAlign:`left`},children:`Shift + Tab`}),(0,T.jsx)(a.td,{style:{textAlign:`left`},children:`Go to the previous element that can have focus`})]}),(0,T.jsxs)(a.tr,{children:[(0,T.jsx)(a.td,{style:{textAlign:`left`},children:`Left arrow`}),(0,T.jsx)(a.td,{style:{textAlign:`left`},children:`If the tabs have focus, go to the previous tab`})]}),(0,T.jsxs)(a.tr,{children:[(0,T.jsx)(a.td,{style:{textAlign:`left`},children:`Right arrow`}),(0,T.jsx)(a.td,{style:{textAlign:`left`},children:`If the tabs have focus, go to the next tab`})]}),(0,T.jsxs)(a.tr,{children:[(0,T.jsx)(a.td,{style:{textAlign:`left`},children:`Home`}),(0,T.jsx)(a.td,{style:{textAlign:`left`},children:`If the tabs have focus, go to the first tab`})]}),(0,T.jsxs)(a.tr,{children:[(0,T.jsx)(a.td,{style:{textAlign:`left`},children:`End`}),(0,T.jsx)(a.td,{style:{textAlign:`left`},children:`If the tabs have focus, go to the last tab`})]})]})]}),`
`,(0,T.jsx)(a.h2,{id:`design`,children:`Design`}),`
`,(0,T.jsx)(a.p,{children:`A line runs under the whole row of tabs, and the selected tab marks itself with a thicker line of its own on top of it.
Hovering a tab that is not selected draws a line in the same colour but thinner than the selected tab’s, so a hovered tab reads as a step below the selected one rather than as a different treatment.`}),`
`,(0,T.jsx)(a.p,{children:`The selected tab is also set in bold.
A copy of the label at that bold weight sits invisibly behind every tab, reserving the width the bold text will need, so selecting a tab does not nudge its neighbours along the row.`}),`
`,(0,T.jsx)(a.p,{children:`Tabs do not shrink to fit.
When the row is too long it scrolls sideways and snaps to the start of a tab, which keeps every label readable instead of squeezing labels until they wrap or truncate.`}),`
`,(0,T.jsx)(a.p,{children:`The focus ring is drawn inside a tab rather than around it.
The row is a scrolling container, and a ring drawn outside the button would be clipped at its edge.`}),`
`,(0,T.jsx)(a.p,{children:`In forced colours mode the selected tab is filled with the system’s selection colour.
The lines that normally mark it are shadows, and shadows are not rendered in that mode.`}),`
`,(0,T.jsx)(a.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,T.jsx)(a.p,{children:`Tabs implement the tab pattern: the row is a tab list, each button is a tab that names the panel it controls and reports whether it is selected, and each panel is a tab panel labelled by its own tab.`}),`
`,(0,T.jsx)(a.p,{children:`Only the selected tab is in the tab order.
Tab therefore moves past the whole row in one step, and the arrow, Home and End keys move between the tabs, wrapping around at either end.`}),`
`,(0,T.jsx)(a.p,{children:`The panel itself can be focused, so Tab from the selected tab lands on the content it revealed rather than skipping past it.
Panels that are not selected are not rendered at all: their content is absent from the page, so it is neither announced nor found by ‘Find in page’.`}),`
`,(0,T.jsx)(a.p,{children:`The invisible bold copy of each label is hidden from assistive technology, so a tab is announced once rather than twice.`}),`
`,(0,T.jsx)(a.h2,{id:`see-also`,children:`See also`}),`
`,(0,T.jsxs)(a.ul,{children:[`
`,(0,T.jsxs)(a.li,{children:[(0,T.jsx)(a.a,{href:`/docs/components-navigation-tab-navigation--docs`,children:`Tab Navigation`}),` – when each tab should navigate to its own page.`]}),`
`]}),`
`,(0,T.jsx)(a.h2,{id:`design-tokens`,children:`Design tokens`}),`
`,(0,T.jsx)(f,{tokens:x})]})}function w(e={}){let{wrapper:t}={...l(),...e.components};return t?(0,T.jsx)(t,{...e,children:(0,T.jsx)(C,{...e})}):C(e)}var T;function E(){return(E=e((()=>{T=c(),u(),a(),d(),S(),m(),g(),v()})))()}E();export{w as default};