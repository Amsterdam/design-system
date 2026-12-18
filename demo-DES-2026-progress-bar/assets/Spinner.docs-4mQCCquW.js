import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,a as n,b as r,c as i,f as a,g as o,m as s,p as c,s as l,y as u}from"./iframe-BDXfjQ4m.js";import{n as d,t as f}from"./DesignTokensTable-D8f4rTOf.js";import{a as p,i as m,n as h,o as g,r as _,t as v}from"./Spinner.stories-DqNeQtIj.js";var y,b;function x(){return(x=e((()=>{y={spinner:{animation:{$value:`ams-spinner-rotate 0.8s linear infinite`,$extensions:{"nl.amsterdam.type":`animation`}},"block-size":{$value:{value:1,unit:`rem`},$type:`dimension`,$description:`The size of the Spinner ring.`},"border-color":{$value:`{ams.color.progress.current}`,$extensions:{"nl.amsterdam.type":`color`}},"border-width":{$value:`{ams.border.width.m}`,$extensions:{"nl.amsterdam.type":`borderWidth`}},"font-size":{$value:`{ams.typography.body-text.font-size}`,$description:`Sets, with the line height, the height of the space a Spinner reserves. It matches the size of body text.`,$extensions:{"nl.amsterdam.type":`fontSize`}},"line-height":{$value:`{ams.typography.body-text.line-height}`,$description:`The height of the space a Spinner reserves. It matches the line height of body text.`,$extensions:{"nl.amsterdam.subtype":`lineHeight`,"nl.amsterdam.type":`number`}},contrast:{"border-color":{$value:`{ams.color.text.default}`,$extensions:{"nl.amsterdam.hint":`Uses a text colour: we consider icons and spinners special kinds of text for now.`,"nl.amsterdam.type":`color`}}},inverse:{"border-color":{$value:`{ams.color.text.inverse}`,$extensions:{"nl.amsterdam.hint":`Uses a text colour: we consider icons and spinners special kinds of text for now.`,"nl.amsterdam.type":`color`}}},"reduced-motion":{animation:{$value:`ams-spinner-rotate 2.4s linear infinite`,$extensions:{"nl.amsterdam.type":`animation`}}}}},b={ams:y}})))()}function S(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...r(),...e.components};return(0,w.jsxs)(w.Fragment,{children:[`
`,`
`,`
`,`
`,(0,w.jsx)(a,{of:_}),`
`,(0,w.jsx)(s,{}),`
`,(0,w.jsx)(i,{of:_}),`
`,(0,w.jsx)(c,{}),`
`,(0,w.jsx)(l,{}),`
`,(0,w.jsx)(t.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,(0,w.jsx)(t.h3,{id:`when-to-use`,children:`When to use`}),`
`,(0,w.jsx)(t.p,{children:`Use a Spinner when content is loading for a short or unknown amount of time.`}),`
`,(0,w.jsx)(t.h3,{id:`when-not-to-use`,children:`When not to use`}),`
`,(0,w.jsx)(t.p,{children:`When large items like cards or tables are loading, render Skeleton instead.
A Skeleton shows users what the content will look like while it is loading, which a Spinner does not.`}),`
`,(0,w.jsxs)(t.p,{children:[`Do not use a Spinner when the duration or progress is known, such as with a file upload.
Show the actual progress with a `,(0,w.jsx)(t.a,{href:`/docs/components-feedback-progress-bar--docs`,children:`Progress Bar`}),` instead.`]}),`
`,(0,w.jsx)(t.h3,{id:`how-to-use`,children:`How to use`}),`
`,(0,w.jsx)(t.p,{children:`Place a Spinner next to text that describes the action or content being loaded.
Avoid using multiple loading indicators in the same view.`}),`
`,(0,w.jsx)(t.p,{children:`Only show a Spinner while the content or action is loading.
Remove the Spinner and show the result, or an error, as soon as loading is finished.`}),`
`,(0,w.jsx)(t.p,{children:`Consider waiting a short moment before showing the Spinner.
This prevents the Spinner from briefly appearing when loading finishes almost immediately.`}),`
`,(0,w.jsxs)(t.p,{children:[`A Spinner is decorative and hidden from screen readers, so it does not announce anything itself.
Make the text next to it a status message, so that screen readers announce the loading state (`,(0,w.jsx)(t.a,{href:`https://www.w3.org/TR/WCAG22/#status-messages`,rel:`nofollow`,children:`WCAG 4.1.3`}),`).
Render the element for that message before loading starts, empty or with an earlier message, and only change its text.
Screen readers announce a status message reliably only if its element already exists when the text changes.
Keep the message available, and change it from a loading message to the result when loading is finished.`]}),`
`,(0,w.jsxs)(t.p,{children:[`Set `,(0,w.jsx)(t.code,{children:`aria-busy="true"`}),` on the region that is loading, and keep the status message outside it.
A screen reader may hold back changes inside a busy region until loading is finished.`]}),`
`,(0,w.jsx)(t.pre,{children:(0,w.jsx)(t.code,{className:`language-tsx`,children:`<>
  <Paragraph role="status">
    Adres wordt opgezocht <Spinner square />
  </Paragraph>
  <div aria-busy="true">…</div>
</>
`})}),`
`,(0,w.jsxs)(t.p,{children:[`When the content has loaded, remove the Spinner, set `,(0,w.jsx)(t.code,{children:`aria-busy`}),` to `,(0,w.jsx)(t.code,{children:`false`}),`, and change the status message, for example to ‘Adres gevonden’.`]}),`
`,(0,w.jsx)(t.h2,{id:`examples`,children:`Examples`}),`
`,(0,w.jsx)(t.h3,{id:`square`,children:`Square`}),`
`,(0,w.jsx)(t.p,{children:`A Spinner sits in a container that has the line height of body text.
Make that container square to give the ring room on both sides, such as next to text.
Keep the default for a Spinner that stands alone or starts a line, so that it lines up with the content around it.`}),`
`,(0,w.jsx)(n,{of:m}),`
`,(0,w.jsx)(t.h3,{id:`contrast-colour`,children:`Contrast colour`}),`
`,(0,w.jsx)(t.p,{children:`Use the contrast colour on a lime, orange, or yellow background.
It will make the Spinner black.`}),`
`,(0,w.jsx)(n,{of:v}),`
`,(0,w.jsx)(t.h3,{id:`inverse-colour`,children:`Inverse colour`}),`
`,(0,w.jsx)(t.p,{children:`Use the inverse colour on an azure, blue, green, magenta, or purple background.
It will make the Spinner white.`}),`
`,(0,w.jsx)(n,{of:h}),`
`,(0,w.jsx)(t.h3,{id:`with-text`,children:`With text`}),`
`,(0,w.jsx)(t.p,{children:`A Spinner follows the text that describes what is loading.
The square container keeps the two apart.`}),`
`,(0,w.jsx)(n,{of:p}),`
`,(0,w.jsx)(t.h2,{id:`features`,children:`Features`}),`
`,(0,w.jsx)(t.p,{children:`A Spinner reserves the line height of body text, so it fits next to body text without changing the height of the line.`}),`
`,(0,w.jsx)(t.h2,{id:`design`,children:`Design`}),`
`,(0,w.jsx)(t.p,{children:`The ring is rounded to an even number of pixels to prevent wobbling.
It is centred on the capital letters of body text, so it does not appear to float above the line.`}),`
`,(0,w.jsx)(t.p,{children:`The ring has one colour and a gap.
The gap makes the rotation visible, and leaving out a second colour keeps the loading state from drawing too much attention.`}),`
`,(0,w.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,w.jsxs)(t.p,{children:[`A Spinner uses `,(0,w.jsx)(t.code,{children:`aria-hidden="true"`}),`, so screen readers ignore it.
The text next to it carries the message.`]}),`
`,(0,w.jsx)(t.p,{children:`Users who prefer reduced motion see a slower rotation, so the ring does not look frozen.
In forced colours mode, the ring takes a system colour and keeps its gap.`}),`
`,(0,w.jsx)(t.h2,{id:`see-also`,children:`See also`}),`
`,(0,w.jsxs)(t.ul,{children:[`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.a,{href:`/docs/components-feedback-progress-bar--docs`,children:`Progress Bar`}),` – for progress towards a known total.`]}),`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.a,{href:`/docs/components-feedback-skeleton--docs`,children:`Skeleton`}),` – for loading states where the shape of the content is known and useful to show while loading.`]}),`
`]}),`
`,(0,w.jsx)(t.h2,{id:`design-tokens`,children:`Design tokens`}),`
`,(0,w.jsx)(f,{tokens:b})]})}function C(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,w.jsx)(t,{...e,children:(0,w.jsx)(S,{...e})}):S(e)}var w;function T(){return(T=e((()=>{w=t(),u(),o(),d(),x(),g()})))()}T();export{C as default};