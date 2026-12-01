import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t,d as n,f as r,i,m as a,n as o,u as s}from"./blocks-CFoVnZbo.js";import{t as c}from"./jsx-runtime-BG4KOiPz.js";import{i as l,r as u}from"./react-Bg8UoiFE.js";import{n as d,t as f}from"./DesignTokensTable-BliDE9Z6.js";import{a as p,i as m,n as h,o as g,r as _,t as v}from"./LinkList.stories-BT6FmMLI.js";import{a as y,n as b,r as x,t as S}from"./LinkListLink.stories-DfUYov3L.js";var C,w;function T(){return(T=e((()=>{C={"link-list":{gap:{$deprecated:"Use `ams.link-list.item.padding-block-end` instead. Will be removed on or after 2027-06-01.",$value:`{ams.link-list.item.padding-block-end}`,$extensions:{"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}},"text-wrap":{$value:`balance`,$extensions:{"nl.amsterdam.type":`textWrap`}},item:{"padding-block-end":{$value:`{ams.space.s}`,$extensions:{"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}}},link:{color:{$value:`{ams.links.color}`,$extensions:{"nl.amsterdam.type":`color`}},"font-family":{$value:`{ams.typography.font-family}`,$extensions:{"nl.amsterdam.type":`fontFamily`}},"font-size":{$value:`{ams.typography.body-text.font-size}`,$extensions:{"nl.amsterdam.type":`fontSize`}},"font-weight":{$value:`{ams.typography.body-text.font-weight}`,$extensions:{"nl.amsterdam.type":`fontWeight`}},gap:{$value:`{ams.space.s}`,$extensions:{"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}},"line-height":{$value:`{ams.typography.body-text.line-height}`,$extensions:{"nl.amsterdam.subtype":`lineHeight`,"nl.amsterdam.type":`number`}},"outline-offset":{$value:`{ams.focus.outline-offset}`,$extensions:{"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}},"text-decoration-line":{$value:`{ams.links.subtle.text-decoration-line}`,$extensions:{"nl.amsterdam.type":`textDecorationLine`}},"text-decoration-thickness":{$value:`{ams.links.text-decoration-thickness}`,$extensions:{"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}},"text-underline-offset":{$value:`{ams.links.text-underline-offset}`,$extensions:{"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}},small:{"font-size":{$value:`{ams.typography.body-text.small.font-size}`,$extensions:{"nl.amsterdam.type":`fontSize`}},"line-height":{$value:`{ams.typography.body-text.small.line-height}`,$extensions:{"nl.amsterdam.subtype":`lineHeight`,"nl.amsterdam.type":`number`}}},large:{"font-size":{$value:`{ams.typography.body-text.large.font-size}`,$extensions:{"nl.amsterdam.type":`fontSize`}},"line-height":{$value:`{ams.typography.body-text.large.line-height}`,$extensions:{"nl.amsterdam.subtype":`lineHeight`,"nl.amsterdam.type":`number`}}},hover:{color:{$value:`{ams.links.hover.color}`,$extensions:{"nl.amsterdam.type":`color`}},"text-decoration-line":{$value:`{ams.links.subtle.hover.text-decoration-line}`,$extensions:{"nl.amsterdam.type":`textDecorationLine`}}},contrast:{color:{$value:`{ams.links.contrast.color}`,$extensions:{"nl.amsterdam.type":`color`}},hover:{color:{$value:`{ams.links.contrast.hover.color}`,$extensions:{"nl.amsterdam.type":`color`}}}},inverse:{color:{$value:`{ams.links.inverse.color}`,$extensions:{"nl.amsterdam.type":`color`}},hover:{color:{$value:`{ams.links.inverse.hover.color}`,$extensions:{"nl.amsterdam.type":`color`}}}}}}},w={ams:C}})))()}function E(e){let a={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...l(),...e.components};return(0,O.jsxs)(O.Fragment,{children:[`
`,`
`,`
`,`
`,(0,O.jsx)(s,{of:h}),`
`,(0,O.jsx)(r,{}),`
`,(0,O.jsx)(t,{of:h}),`
`,(0,O.jsx)(n,{}),`
`,(0,O.jsx)(a.p,{children:`This component has no props to configure.`}),`
`,(0,O.jsx)(a.h2,{id:`subcomponents`,children:`Subcomponents`}),`
`,(0,O.jsx)(a.h3,{id:`link`,children:`Link`}),`
`,(0,O.jsxs)(a.p,{children:[`The Link List Link renders both the `,(0,O.jsx)(a.code,{children:`<li>`}),` and `,(0,O.jsx)(a.code,{children:`<a>`}),` elements.
Any attributes and the `,(0,O.jsx)(a.code,{children:`ref`}),` are passed on to the `,(0,O.jsx)(a.code,{children:`<a>`}),` element.`]}),`
`,(0,O.jsxs)(a.p,{children:[(0,O.jsx)(a.strong,{children:`Note`}),`: In your own HTML, give each `,(0,O.jsx)(a.code,{children:`<li>`}),` the class `,(0,O.jsx)(a.code,{children:`ams-link-list__item`}),`.
Styling items without it is `,(0,O.jsx)(a.strong,{children:`deprecated`}),`.
It keeps working until its removal on or after 1 June 2027.`]}),`
`,(0,O.jsx)(o,{of:x}),`
`,(0,O.jsx)(i,{of:x}),`
`,(0,O.jsx)(a.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,(0,O.jsx)(a.h3,{id:`when-to-use`,children:`When to use`}),`
`,(0,O.jsx)(a.p,{children:`Use a Link List to present multiple links within a theme.`}),`
`,(0,O.jsx)(a.h3,{id:`when-not-to-use`,children:`When not to use`}),`
`,(0,O.jsxs)(a.p,{children:[`Do not put a link to the wider set in the list itself.
A list of three news items and a fourth link reading ‘More news’ says that all four are the same kind of thing, where the last one is about the set rather than one of it.
Give that link a `,(0,O.jsx)(a.a,{href:`/docs/components-navigation-standalone-link--docs`,children:`Standalone Link`}),` below the list instead, as in the example.`]}),`
`,(0,O.jsxs)(a.p,{children:[`Do not use a Link List for a single link.
It is announced as a list of one item, which tells a reader nothing they could not see.
A `,(0,O.jsx)(a.a,{href:`/docs/components-navigation-standalone-link--docs`,children:`Standalone Link`}),` is the component for one link on a line of its own.`]}),`
`,(0,O.jsxs)(a.p,{children:[`For additional guidelines, refer to the `,(0,O.jsx)(a.a,{href:`/docs/components-navigation-link--docs`,children:`Link`}),` component.`]}),`
`,(0,O.jsx)(a.h2,{id:`examples`,children:`Examples`}),`
`,(0,O.jsx)(a.h3,{id:`with-heading`,children:`With heading`}),`
`,(0,O.jsxs)(a.p,{children:[`A list of links often appears in a block with a `,(0,O.jsx)(a.a,{href:`/docs/components-text-heading--docs`,children:`Heading`}),`.
Use a size of ‘level-3’ for the Heading and add a small bottom margin.`]}),`
`,(0,O.jsx)(o,{of:p}),`
`,(0,O.jsx)(a.h3,{id:`a-link-to-the-wider-set`,children:`A link to the wider set`}),`
`,(0,O.jsxs)(a.p,{children:[`A list of links is often drawn from a longer one, with a link to the rest below it.
That link goes outside the list, as a `,(0,O.jsx)(a.a,{href:`/docs/components-navigation-standalone-link--docs`,children:`Standalone Link`}),`: it points at the set the list came from rather than being one of its members, and a reader hears the list end before it.
`,(0,O.jsx)(a.a,{href:`/docs/utilities-css-prose--docs`,children:`Prose`}),` spaces the two, so neither takes a margin of its own.`]}),`
`,(0,O.jsx)(o,{of:_}),`
`,(0,O.jsx)(a.h3,{id:`custom-icons`,children:`Custom icons`}),`
`,(0,O.jsx)(a.p,{children:`Replace the list icon with a more meaningful one to help understand a link more quickly or easily.
Avoid using both semantic and list icons in the same list.`}),`
`,(0,O.jsx)(o,{of:v}),`
`,(0,O.jsx)(a.h3,{id:`small-text`,children:`Small text`}),`
`,(0,O.jsx)(a.p,{children:`We use a smaller font size for text in a Figure Caption and for metadata like dates or categories.
When using a list in small text, set the prop for each item in the list.`}),`
`,(0,O.jsx)(o,{of:m}),`
`,(0,O.jsx)(a.h3,{id:`on-a-coloured-background`,children:`On a coloured background`}),`
`,(0,O.jsxs)(a.p,{children:[`A Link on a coloured background must set `,(0,O.jsx)(a.a,{href:`/docs/brand-design-tokens-colour--docs#pairing-foreground-with-background-colours`,children:`the correct text colour`}),` to provide enough contrast.
We have lighter and darker background colours, and links behave differently on each.`]}),`
`,(0,O.jsx)(a.h4,{id:`contrast-colour`,children:`Contrast colour`}),`
`,(0,O.jsx)(a.p,{children:`Use the contrast colour on a lime, orange or yellow background.
It will make the Link black.`}),`
`,(0,O.jsx)(o,{of:S}),`
`,(0,O.jsx)(a.h4,{id:`inverse-colour`,children:`Inverse colour`}),`
`,(0,O.jsx)(a.p,{children:`Use the inverse colour on an azure, blue, green, magenta or purple background.
It will make the Link white.`}),`
`,(0,O.jsx)(o,{of:b}),`
`,(0,O.jsx)(a.h2,{id:`design`,children:`Design`}),`
`,(0,O.jsx)(a.p,{children:`Every list item starts with a chevron.
It emphasises the list structure and thematic coherence.
The chevron is part of the link.
Therefore, it is blue and clickable.`}),`
`,(0,O.jsx)(a.p,{children:`The chevron stays beside the first line of a link that wraps, rather than centring itself against the whole block.
A list of long links keeps a straight column of chevrons that way, in the place a list marker would occupy.`}),`
`,(0,O.jsx)(a.p,{children:`A link that runs onto more than one line has its line lengths balanced, so a narrow column does not strand a single short word on the last line.`}),`
`,(0,O.jsxs)(a.p,{children:[`Links are not underlined until the pointer is over them.
The chevron identifies them in the meantime, the same way it does for a `,(0,O.jsx)(a.a,{href:`/docs/components-navigation-standalone-link--docs`,children:`Standalone Link`}),`, which is what lets the two be swapped for one another.`]}),`
`,(0,O.jsx)(a.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,O.jsxs)(a.p,{children:[`A Link List renders `,(0,O.jsx)(a.code,{children:`ul`}),` and `,(0,O.jsx)(a.code,{children:`li`}),` elements with the link inside each item, so screen readers announce it as a list and report how many links it holds before reading them.`]}),`
`,(0,O.jsx)(a.p,{children:`The chevron sits inside the link and adds nothing to its name.
It also belongs to the target, so the whole of it responds to a click, not only the words.`}),`
`,(0,O.jsxs)(a.p,{children:[`Because the chevron marks each link, colour is not the only thing distinguishing them from the text around them, as `,(0,O.jsx)(a.a,{href:`https://www.w3.org/TR/WCAG22/#use-of-color`,rel:`nofollow`,children:`WCAG 1.4.1`}),` requires.`]}),`
`,(0,O.jsx)(a.h2,{id:`see-also`,children:`See also`}),`
`,(0,O.jsxs)(a.ul,{children:[`
`,(0,O.jsxs)(a.li,{children:[(0,O.jsx)(a.a,{href:`/docs/components-navigation-link--docs`,children:`Link`}),` – for individual links.`]}),`
`,(0,O.jsxs)(a.li,{children:[(0,O.jsx)(a.a,{href:`/docs/utilities-css-prose--docs`,children:`Prose`}),` – applies the recommended vertical spacing for editorial content.`]}),`
`]}),`
`,(0,O.jsx)(a.h2,{id:`design-tokens`,children:`Design tokens`}),`
`,(0,O.jsx)(f,{tokens:w})]})}function D(e={}){let{wrapper:t}={...l(),...e.components};return t?(0,O.jsx)(t,{...e,children:(0,O.jsx)(E,{...e})}):E(e)}var O;function k(){return(k=e((()=>{O=c(),u(),a(),d(),T(),g(),y()})))()}k();export{D as default};