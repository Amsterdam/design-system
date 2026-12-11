import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,a as n,b as r,c as i,f as a,g as o,m as s,p as c,s as l,y as u}from"./iframe-CQYvWkGO.js";import{n as d,t as f}from"./DesignTokensTable-B3zn1sFg.js";import{a as p,i as m,n as h,r as g,t as _}from"./Column.stories-k2fuZnZo.js";var v,y;function b(){return(b=e((()=>{v={column:{gap:{"x-small":{$value:`{ams.space.xs}`,$extensions:{"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}},small:{$value:`{ams.space.s}`,$extensions:{"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}},medium:{$value:`{ams.space.m}`,$extensions:{"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}},large:{$value:`{ams.space.l}`,$extensions:{"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}},"x-large":{$value:`{ams.space.xl}`,$extensions:{"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}}}}},y={ams:v}})))()}function x(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...r(),...e.components};return(0,C.jsxs)(C.Fragment,{children:[`
`,`
`,`
`,`
`,(0,C.jsx)(a,{of:h}),`
`,(0,C.jsx)(s,{}),`
`,(0,C.jsx)(i,{of:h}),`
`,(0,C.jsx)(c,{}),`
`,(0,C.jsx)(l,{}),`
`,(0,C.jsx)(t.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,(0,C.jsx)(t.h3,{id:`when-to-use`,children:`When to use`}),`
`,(0,C.jsx)(t.p,{children:`Wrap a Column around a set of elements that need the same amount of white space between them.`}),`
`,(0,C.jsx)(t.h3,{id:`when-not-to-use`,children:`When not to use`}),`
`,(0,C.jsxs)(t.p,{children:[`Do not use a Column for text – various types of elements require different amounts of space between them.
Wrap editorial content in the `,(0,C.jsx)(t.a,{href:`/docs/utilities-css-prose--docs`,children:`Prose`}),` utility class to have all spacing set automatically.`]}),`
`,(0,C.jsxs)(t.p,{children:[`To add white space below a single element, use `,(0,C.jsx)(t.a,{href:`/docs/utilities-css-margin--docs`,children:`Margin Bottom`}),` instead.`]}),`
`,(0,C.jsx)(t.h3,{id:`how-to-use`,children:`How to use`}),`
`,(0,C.jsxs)(t.p,{children:[`Give a Column a name when you set `,(0,C.jsx)(t.code,{children:`as="section"`}),`.
A `,(0,C.jsx)(t.code,{children:`section`}),` reaches assistive technology as a landmark only once it has one, so give the heading inside it an `,(0,C.jsx)(t.code,{children:`id`}),` and point `,(0,C.jsx)(t.code,{children:`aria-labelledby`}),` at that id.
Without a name the element groups the content in the markup but adds nothing anyone can navigate to.`]}),`
`,(0,C.jsx)(t.h2,{id:`examples`,children:`Examples`}),`
`,(0,C.jsx)(t.h3,{id:`alignment`,children:`Alignment`}),`
`,(0,C.jsx)(t.p,{children:`Items in the column can be aligned vertically in several ways:`}),`
`,(0,C.jsxs)(t.ul,{children:[`
`,(0,C.jsxs)(t.li,{children:[(0,C.jsx)(t.code,{children:`center`}),` – centre items within the column.`]}),`
`,(0,C.jsxs)(t.li,{children:[(0,C.jsx)(t.code,{children:`end`}),` – align items to the bottom of the column – to the bottom.`]}),`
`,(0,C.jsxs)(t.li,{children:[(0,C.jsx)(t.code,{children:`between`}),` – distribute whitespace between items.`]}),`
`,(0,C.jsxs)(t.li,{children:[(0,C.jsx)(t.code,{children:`around`}),` – distribute whitespace around items.`]}),`
`,(0,C.jsxs)(t.li,{children:[(0,C.jsx)(t.code,{children:`evenly`}),` – distribute whitespace evenly around items.`]}),`
`]}),`
`,(0,C.jsxs)(t.p,{children:[`By default, items align to the `,(0,C.jsx)(t.code,{children:`start`}),` of the column – at the top.
This option has no class name or prop value.`]}),`
`,(0,C.jsx)(t.p,{children:`This example centres three items vertically.`}),`
`,(0,C.jsx)(n,{of:_}),`
`,(0,C.jsx)(t.h3,{id:`horizontal-alignment`,children:`Horizontal alignment`}),`
`,(0,C.jsx)(t.p,{children:`Items in the column can be aligned horizontally in several ways:`}),`
`,(0,C.jsxs)(t.ul,{children:[`
`,(0,C.jsxs)(t.li,{children:[(0,C.jsx)(t.code,{children:`start`}),` – align items to the start of the column. This is the left side in left-to-right languages.`]}),`
`,(0,C.jsxs)(t.li,{children:[(0,C.jsx)(t.code,{children:`center`}),` – centre items within the column.`]}),`
`,(0,C.jsxs)(t.li,{children:[(0,C.jsx)(t.code,{children:`end`}),` – align items to the end of the column. This is the right side in left-to-right languages.`]}),`
`]}),`
`,(0,C.jsx)(t.p,{children:`This example centres three items horizontally.`}),`
`,(0,C.jsx)(n,{of:g}),`
`,(0,C.jsx)(t.h3,{id:`improve-semantics`,children:`Improve semantics`}),`
`,(0,C.jsxs)(t.p,{children:[`By default, a Column renders a `,(0,C.jsx)(t.code,{children:`<div>`}),` element in HTML.
Use the `,(0,C.jsx)(t.code,{children:`as`}),` prop to make your markup more semantic.
In this example, the Column uses a `,(0,C.jsx)(t.code,{children:`<section>`}),` element to group the heading and the cards.`]}),`
`,(0,C.jsx)(n,{of:m}),`
`,(0,C.jsx)(t.h2,{id:`features`,children:`Features`}),`
`,(0,C.jsxs)(t.p,{children:[`Five sizes of `,(0,C.jsx)(t.a,{href:`/docs/brand-design-tokens-space--docs`,children:`space`}),` are available for the width or height of the gap.
The medium gap is the default.`]}),`
`,(0,C.jsx)(t.p,{children:`Align the elements horizontally or vertically through the alignment props.`}),`
`,(0,C.jsx)(t.h2,{id:`design`,children:`Design`}),`
`,(0,C.jsx)(t.p,{children:`The gap is the only spacing a Column provides.
There is no padding, no margin, and no divider between items, so the space belongs to the container and the items keep whatever spacing they define for themselves.`}),`
`,(0,C.jsx)(t.p,{children:`All five gaps scale with the width of the window rather than stepping at a breakpoint.
The white space in a layout therefore grows in proportion with the type and the grid around it, instead of holding still until a threshold is crossed.`}),`
`,(0,C.jsxs)(t.p,{children:[`Every item in a Column gets the same gap, which is why ‘When not to use’ steers editorial text towards `,(0,C.jsx)(t.a,{href:`/docs/utilities-css-prose--docs`,children:`Prose`}),`.
A heading needs less space above the paragraph it introduces than below the one before it, and a single gap cannot express that.`]}),`
`,(0,C.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,C.jsxs)(t.p,{children:[`A Column renders a `,(0,C.jsx)(t.code,{children:`div`}),` by default, which adds nothing to the accessibility tree.
Its items are announced exactly as they would be without it, in the order they appear in the markup.`]}),`
`,(0,C.jsxs)(t.p,{children:[`The `,(0,C.jsx)(t.code,{children:`as`}),` prop can render an `,(0,C.jsx)(t.code,{children:`article`}),` or a `,(0,C.jsx)(t.code,{children:`section`}),` instead, which does reach assistive technology.
‘How to use’ covers what a `,(0,C.jsx)(t.code,{children:`section`}),` needs before it becomes a landmark.`]}),`
`,(0,C.jsx)(t.h2,{id:`see-also`,children:`See also`}),`
`,(0,C.jsxs)(t.ul,{children:[`
`,(0,C.jsxs)(t.li,{children:[(0,C.jsx)(t.a,{href:`/docs/components-layout-row--docs`,children:`Row`}),` – stacks its children horizontally instead.`]}),`
`,(0,C.jsxs)(t.li,{children:[(0,C.jsx)(t.a,{href:`/docs/docs-guidelines-spacing--docs`,children:`Spacing`}),` – which tools to use for white space and when.`]}),`
`]}),`
`,(0,C.jsx)(t.h2,{id:`design-tokens`,children:`Design tokens`}),`
`,(0,C.jsx)(f,{tokens:y})]})}function S(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,C.jsx)(t,{...e,children:(0,C.jsx)(x,{...e})}):x(e)}var C;function w(){return(w=e((()=>{C=t(),u(),o(),d(),b(),p()})))()}w();export{S as default};