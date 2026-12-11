import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,b as n,d as r,f as i,g as a,p as o,s,y as c}from"./iframe-CvBW5mfi.js";import{n as l,t as u}from"./Gap.stories-DH0Pwzbm.js";var d;function f(){return(f=e((()=>{d=`<!-- @license CC0-1.0 -->

# Gap

Adds white space between a set of elements.

## Class names

Five options are available for the width or height of the gap:

- \`ams-gap-xs\`
- \`ams-gap-s\`
- \`ams-gap-m\`
- \`ams-gap-l\`
- \`ams-gap-xl\`

These classes apply the [design tokens for space](https://designsystem.amsterdam/?path=/docs/brand-design-tokens-space--docs).

Because spacing is responsive, the gaps are as well.
They are also smaller in [Compact Mode](https://designsystem.amsterdam/?path=/docs/docs-guidelines-modes--docs).

## Guidelines

- Use this utility class to vertically separate the children of a parent element from each other.
- Do not use it on the Grid component.
  Grid is responsible for its own gaps.
- Do not use it on Link List, Ordered List or Unordered List.
  Their items have space between them already, and the gap adds to it.
- Do not use it for text – various types of elements require different amounts of space between them.
  Wrap editorial content in the [Prose](https://designsystem.amsterdam/?path=/docs/utilities-css-prose--docs) utility class to have all spacing set automatically.
- It can be used on any other element and sets the \`gap\` CSS property.
  It also makes the element a grid container; the gap would be ignored otherwise.
  These declarations are marked with the \`!important\` flag to ensure they override any other gaps and display modes.
- To add a gap between 2 siblings, the first one can be given a [Margin Bottom](https://designsystem.amsterdam/?path=/docs/utilities-css-margin--docs) instead.
  This may be preferable because it doesn’t change the parent’s display mode.
`})))()}function p(e){let t={a:`a`,h2:`h2`,li:`li`,ul:`ul`,...n(),...e.components};return(0,h.jsxs)(h.Fragment,{children:[`
`,`
`,`
`,(0,h.jsx)(i,{of:u}),`
`,(0,h.jsx)(r,{children:d}),`
`,(0,h.jsx)(o,{}),`
`,(0,h.jsx)(s,{}),`
`,(0,h.jsx)(t.h2,{id:`see-also`,children:`See also`}),`
`,(0,h.jsxs)(t.ul,{children:[`
`,(0,h.jsxs)(t.li,{children:[(0,h.jsx)(t.a,{href:`/docs/docs-guidelines-spacing--docs`,children:`Spacing`}),` – which tools to use for white space and when.`]}),`
`]})]})}function m(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,h.jsx)(t,{...e,children:(0,h.jsx)(p,{...e})}):p(e)}var h;function g(){return(g=e((()=>{h=t(),c(),a(),f(),l()})))()}g();export{m as default};