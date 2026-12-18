import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,a as n,b as r,c as i,f as a,g as o,m as s,p as c,s as l,y as u}from"./iframe-SVung89l.js";import{n as d,t as f}from"./DesignTokensTable-RMFNE0Q_.js";import{i as p,n as m,r as h,t as g}from"./Tabs.stories-Dge15vOm.js";import{r as _,t as v}from"./TabsButton.stories-BiYEDlJl.js";import{r as y,t as b}from"./TabsPanel.stories-DnfRfrJE.js";var x,S;function C(){return(C=e((()=>{x={tabs:{gap:{$value:`{ams.space.m}`,$extensions:{"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}},list:{"box-shadow":{$type:`shadow`,$value:{inset:!0,offsetX:{value:0,unit:`rem`},offsetY:`{ams.border.width.negative.m}`,blur:{value:0,unit:`rem`},spread:{value:0,unit:`rem`},color:`{ams.color.separator}`}}},button:{gap:{$value:`{ams.space.s}`,$extensions:{"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}},color:{$value:`{ams.color.interactive.default}`,$extensions:{"nl.amsterdam.type":`color`}},cursor:{$value:`{ams.cursor.interactive}`,$extensions:{"nl.amsterdam.type":`cursor`}},"font-family":{$value:`{ams.typography.font-family}`,$extensions:{"nl.amsterdam.type":`fontFamily`}},"font-size":{$value:`{ams.typography.body-text.font-size}`,$extensions:{"nl.amsterdam.type":`fontSize`}},"font-weight":{$value:`{ams.typography.body-text.font-weight}`,$extensions:{"nl.amsterdam.type":`fontWeight`}},"line-height":{$value:`{ams.typography.body-text.line-height}`,$extensions:{"nl.amsterdam.subtype":`lineHeight`,"nl.amsterdam.type":`number`}},"outline-offset":{$value:`calc({ams.focus.outline-offset} * -1)`,$extensions:{"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}},"padding-block":{$value:`{ams.space.s}`,$extensions:{"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}},"padding-inline":{$value:`{ams.space.m}`,$extensions:{"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}},hover:{"box-shadow":{$type:`shadow`,$value:{inset:!0,offsetX:{value:0,unit:`rem`},offsetY:`{ams.border.width.negative.m}`,blur:{value:0,unit:`rem`},spread:{value:0,unit:`rem`},color:`currentColor`}},color:{$value:`{ams.color.interactive.hover}`,$extensions:{"nl.amsterdam.type":`color`}}},selected:{"box-shadow":{$type:`shadow`,$value:{inset:!0,offsetX:{value:0,unit:`rem`},offsetY:`{ams.border.width.negative.xl}`,blur:{value:0,unit:`rem`},spread:{value:0,unit:`rem`},color:`currentColor`}},"font-weight":{$value:`{ams.typography.body-text.bold.font-weight}`,$extensions:{"nl.amsterdam.type":`fontWeight`}}},disabled:{color:{$value:`{ams.color.interactive.disabled}`,$extensions:{"nl.amsterdam.type":`color`}},cursor:{$value:`{ams.cursor.disabled}`,$extensions:{"nl.amsterdam.type":`cursor`}}}}}},S={ams:x}})))()}function w(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...r(),...e.components};return(0,E.jsxs)(E.Fragment,{children:[`
`,`
`,`
`,`
`,(0,E.jsx)(a,{of:g}),`
`,(0,E.jsx)(s,{}),`
`,(0,E.jsx)(i,{of:g}),`
`,(0,E.jsx)(c,{}),`
`,(0,E.jsx)(l,{}),`
`,(0,E.jsx)(t.h2,{id:`subcomponents`,children:`Subcomponents`}),`
`,(0,E.jsx)(t.p,{children:`The List groups the Buttons of all tabs; it has no props of its own and is visible in the example above.`}),`
`,(0,E.jsx)(t.h3,{id:`button`,children:`Button`}),`
`,(0,E.jsxs)(t.p,{children:[`Activates its tab.
Point the required `,(0,E.jsx)(t.code,{children:`aria-controls`}),` prop at the `,(0,E.jsx)(t.code,{children:`id`}),` of the corresponding Panel.`]}),`
`,(0,E.jsx)(n,{of:v}),`
`,(0,E.jsx)(l,{of:v}),`
`,(0,E.jsx)(t.h3,{id:`with-icons`,children:`With icons`}),`
`,(0,E.jsx)(t.p,{children:`Each button can display an icon before its label.`}),`
`,(0,E.jsx)(n,{of:h}),`
`,(0,E.jsx)(t.h3,{id:`panel`,children:`Panel`}),`
`,(0,E.jsxs)(t.p,{children:[`Holds the content of a tab.
Its `,(0,E.jsx)(t.code,{children:`id`}),` connects it to the Button that controls it.`]}),`
`,(0,E.jsx)(n,{of:b}),`
`,(0,E.jsx)(l,{of:b}),`
`,(0,E.jsx)(t.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,(0,E.jsx)(t.h3,{id:`when-to-use`,children:`When to use`}),`
`,(0,E.jsx)(t.p,{children:`Use Tabs to let related content fragments share a space on the current page.
Each tab has a button that shows its content in a panel.`}),`
`,(0,E.jsx)(t.p,{children:`The content of each tab must be usable independent of the others.`}),`
`,(0,E.jsx)(t.h3,{id:`when-not-to-use`,children:`When not to use`}),`
`,(0,E.jsxs)(t.p,{children:[`Do not use Tabs to toggle between large amounts of primary content.
That would come down to navigating between pages.
In this context, use `,(0,E.jsx)(t.a,{href:`/docs/components-navigation-tab-navigation--docs`,children:`Tab Navigation`}),` to offer the user the benefits of links.`]}),`
`,(0,E.jsx)(t.h3,{id:`how-to-use`,children:`How to use`}),`
`,(0,E.jsxs)(t.p,{children:[`Create a panel for each button.
Add an `,(0,E.jsx)(t.code,{children:`aria-controls`}),` attribute to each button and match its value to the `,(0,E.jsx)(t.code,{children:`id`}),` of the associated panel.`]}),`
`,(0,E.jsx)(t.h2,{id:`examples`,children:`Examples`}),`
`,(0,E.jsx)(t.h3,{id:`with-badges`,children:`With badges`}),`
`,(0,E.jsxs)(t.p,{children:[`Set `,(0,E.jsx)(t.code,{children:`badge={{ label: 3, color: 'red' }}`}),` on a Button to display a count or short label after its text.
The `,(0,E.jsx)(t.code,{children:`label`}),` accepts a string or number, including zero; `,(0,E.jsx)(t.code,{children:`color`}),` is optional and uses the `,(0,E.jsx)(t.a,{href:`/docs/components-feedback-badge--docs`,children:`Badge`}),` colours.
Keep the meaning clear from the tab text and badge label, without relying on colour alone.`]}),`
`,(0,E.jsx)(n,{of:m}),`
`,(0,E.jsx)(t.h2,{id:`features`,children:`Features`}),`
`,(0,E.jsx)(t.h3,{id:`keyboard-navigation`,children:`Keyboard navigation`}),`
`,(0,E.jsxs)(t.table,{children:[(0,E.jsx)(t.thead,{children:(0,E.jsxs)(t.tr,{children:[(0,E.jsx)(t.th,{style:{textAlign:`left`},children:`Key`}),(0,E.jsx)(t.th,{style:{textAlign:`left`},children:`Behaviour`})]})}),(0,E.jsxs)(t.tbody,{children:[(0,E.jsxs)(t.tr,{children:[(0,E.jsx)(t.td,{style:{textAlign:`left`},children:`Enter or Space`}),(0,E.jsx)(t.td,{style:{textAlign:`left`},children:`Open or close the tab that has the focus`})]}),(0,E.jsxs)(t.tr,{children:[(0,E.jsx)(t.td,{style:{textAlign:`left`},children:`Tab`}),(0,E.jsx)(t.td,{style:{textAlign:`left`},children:`Go to the next element that can have focus`})]}),(0,E.jsxs)(t.tr,{children:[(0,E.jsx)(t.td,{style:{textAlign:`left`},children:`Shift + Tab`}),(0,E.jsx)(t.td,{style:{textAlign:`left`},children:`Go to the previous element that can have focus`})]}),(0,E.jsxs)(t.tr,{children:[(0,E.jsx)(t.td,{style:{textAlign:`left`},children:`Left arrow`}),(0,E.jsx)(t.td,{style:{textAlign:`left`},children:`If the tabs have focus, go to the previous tab`})]}),(0,E.jsxs)(t.tr,{children:[(0,E.jsx)(t.td,{style:{textAlign:`left`},children:`Right arrow`}),(0,E.jsx)(t.td,{style:{textAlign:`left`},children:`If the tabs have focus, go to the next tab`})]}),(0,E.jsxs)(t.tr,{children:[(0,E.jsx)(t.td,{style:{textAlign:`left`},children:`Home`}),(0,E.jsx)(t.td,{style:{textAlign:`left`},children:`If the tabs have focus, go to the first tab`})]}),(0,E.jsxs)(t.tr,{children:[(0,E.jsx)(t.td,{style:{textAlign:`left`},children:`End`}),(0,E.jsx)(t.td,{style:{textAlign:`left`},children:`If the tabs have focus, go to the last tab`})]})]})]}),`
`,(0,E.jsx)(t.h2,{id:`design`,children:`Design`}),`
`,(0,E.jsx)(t.p,{children:`A line runs under the whole row of tabs, and the selected tab marks itself with a thicker line of its own on top of it.
Hovering a tab that is not selected draws a line in the same colour but thinner than the selected tab’s, so a hovered tab reads as a step below the selected one rather than as a different treatment.`}),`
`,(0,E.jsx)(t.p,{children:`The selected tab is also set in bold.
A copy of the label at that bold weight sits invisibly behind every tab, reserving the width the bold text will need, so selecting a tab does not nudge its neighbours along the row.`}),`
`,(0,E.jsx)(t.p,{children:`Tabs do not shrink to fit.
When the row is too long it scrolls sideways and snaps to the start of a tab, which keeps every label readable instead of squeezing labels until they wrap or truncate.`}),`
`,(0,E.jsx)(t.p,{children:`The focus ring is drawn inside a tab rather than around it.
The row is a scrolling container, and a ring drawn outside the button would be clipped at its edge.`}),`
`,(0,E.jsx)(t.p,{children:`In forced colours mode the selected tab is filled with the system’s selection colour.
The lines that normally mark it are shadows, and shadows are not rendered in that mode.`}),`
`,(0,E.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,E.jsx)(t.p,{children:`Tabs implement the tab pattern: the row is a tab list, each button is a tab that names the panel it controls and reports whether it is selected, and each panel is a tab panel labelled by its own tab.`}),`
`,(0,E.jsx)(t.p,{children:`Only the selected tab is in the tab order.
Tab therefore moves past the whole row in one step, and the arrow, Home and End keys move between the tabs, wrapping around at either end.`}),`
`,(0,E.jsx)(t.p,{children:`The panel itself can be focused, so Tab from the selected tab lands on the content it revealed rather than skipping past it.
Panels that are not selected are not rendered at all: their content is absent from the page, so it is neither announced nor found by ‘Find in page’.`}),`
`,(0,E.jsx)(t.p,{children:`The invisible bold copy of each label is hidden from assistive technology, so a tab is announced once rather than twice.
The badge label is included in the tab’s accessible name after its text.`}),`
`,(0,E.jsx)(t.h2,{id:`see-also`,children:`See also`}),`
`,(0,E.jsxs)(t.ul,{children:[`
`,(0,E.jsxs)(t.li,{children:[(0,E.jsx)(t.a,{href:`/docs/components-navigation-tab-navigation--docs`,children:`Tab Navigation`}),` – when each tab should navigate to its own page.`]}),`
`]}),`
`,(0,E.jsx)(t.h2,{id:`design-tokens`,children:`Design tokens`}),`
`,(0,E.jsx)(f,{tokens:S})]})}function T(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,E.jsx)(t,{...e,children:(0,E.jsx)(w,{...e})}):w(e)}var E;function D(){return(D=e((()=>{E=t(),u(),o(),d(),C(),p(),_(),y()})))()}D();export{T as default};