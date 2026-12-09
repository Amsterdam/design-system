import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,a as n,b as r,c as i,f as a,g as o,m as s,p as c,s as l,y as u}from"./iframe-CsHht0iC.js";import{n as d,t as f}from"./DesignTokensTable-DFZDjy-Q.js";import{i as p,n as m,r as h,t as g}from"./ProgressBar.stories-DxscdCEf.js";var _,v;function y(){return(y=e((()=>{_={"progress-bar":{"background-color":{$value:`#d1d1d1`,$description:`A neutral grey for the part that is not completed yet. No brand colour represents this use.`,$extensions:{"nl.amsterdam.type":`color`}},"block-size":{$value:{value:1,unit:`rem`},$type:`dimension`},"transition-duration":{$value:`0.3s`,$type:`duration`},"transition-timing-function":{$value:`ease`,$extensions:{"nl.amsterdam.type":`transitionTimingFunction`}},fill:{"background-color":{$value:`{ams.color.progress.completed}`,$extensions:{"nl.amsterdam.type":`color`}}},contrast:{"background-color":{$value:`{ams.color.background.default}`,$extensions:{"nl.amsterdam.type":`color`}},fill:{"background-color":{$value:`{ams.color.text.default}`,$extensions:{"nl.amsterdam.hint":`Uses a text colour: no brand colour represents a fill on a light coloured background.`,"nl.amsterdam.type":`color`}}}},inverse:{"background-color":{$value:`{ams.color.background.default}`,$extensions:{"nl.amsterdam.type":`color`}}}}},v={ams:_}})))()}function b(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...r(),...e.components};return(0,S.jsxs)(S.Fragment,{children:[`
`,`
`,`
`,`
`,(0,S.jsx)(a,{of:h}),`
`,(0,S.jsx)(s,{}),`
`,(0,S.jsx)(i,{of:h}),`
`,(0,S.jsx)(c,{}),`
`,(0,S.jsx)(l,{}),`
`,(0,S.jsx)(t.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,(0,S.jsx)(t.h3,{id:`when-to-use`,children:`When to use`}),`
`,(0,S.jsx)(t.p,{children:`Use a Progress Bar to show how much of a process with a known total is completed.
Examples are the part of a work queue that is handled, the documents received for a case, a batch of letters being sent, or the upload of a file.`}),`
`,(0,S.jsx)(t.h3,{id:`when-not-to-use`,children:`When not to use`}),`
`,(0,S.jsxs)(t.p,{children:[`Do not use a Progress Bar when the amount of progress is unknown.
Use a `,(0,S.jsx)(t.a,{href:`/docs/components-feedback-spinner--docs`,children:`Spinner`}),` instead.
A Spinner stands in for a part of the interface that is still loading, while a Progress Bar tells users something about the process itself.`]}),`
`,(0,S.jsxs)(t.p,{children:[`Do not use a Progress Bar to show the status of a multi-step process, such as the handling of a permit application.
Use a `,(0,S.jsx)(t.a,{href:`/docs/components-containers-progress-list--docs`,children:`Progress List`}),` instead, which shows which steps are completed, current, or upcoming.`]}),`
`,(0,S.jsx)(t.p,{children:`Do not use a Progress Bar for a measurement against a limit, such as a budget that is spent or the places that are taken.
That is not progress towards an end.`}),`
`,(0,S.jsx)(t.h3,{id:`how-to-use`,children:`How to use`}),`
`,(0,S.jsxs)(t.p,{children:[`A Progress Bar is only the bar.
Put a text next to it that states the progress, for example in a `,(0,S.jsx)(t.a,{href:`/docs/components-text-paragraph--docs`,children:`Paragraph`}),` above it in a `,(0,S.jsx)(t.a,{href:`/docs/components-layout-column--docs`,children:`Column`}),`, or beside it in a `,(0,S.jsx)(t.a,{href:`/docs/components-layout-row--docs`,children:`Row`}),`.
Do not derive that text from `,(0,S.jsx)(t.code,{children:`value`}),` and `,(0,S.jsx)(t.code,{children:`max`}),` alone: say what is being counted, as in ‘12 van de 30 meldingen afgehandeld’.`]}),`
`,(0,S.jsxs)(t.p,{children:[`Give that text an `,(0,S.jsx)(t.code,{children:`id`}),` and pass it to the Progress Bar through `,(0,S.jsx)(t.code,{children:`aria-labelledby`}),`.
Screen readers then announce the text as the name of the bar.`]}),`
`,(0,S.jsx)(t.pre,{children:(0,S.jsx)(t.code,{className:`language-tsx`,children:`<Column gap="x-small">
  <Paragraph id="report-count-label">12 van de 30 meldingen afgehandeld</Paragraph>
  <ProgressBar aria-labelledby="report-count-label" max={30} value={12} />
</Column>
`})}),`
`,(0,S.jsxs)(t.p,{children:[`Where there is no room for a visible text, such as in a table cell, set `,(0,S.jsx)(t.code,{children:`accessibleName`}),` instead.
The Progress Bar then carries that text for screen readers only.
Without either, the bar is named ‘Voortgang’, which tells screen reader users little: always provide one of the two.`]}),`
`,(0,S.jsx)(t.p,{children:`Only show a total if it holds true for the entire process.`}),`
`,(0,S.jsx)(t.p,{children:`A Progress Bar does not announce a change of its value.
If screen reader users should hear the change, let the page announce it with a single status message.`}),`
`,(0,S.jsx)(t.h2,{id:`examples`,children:`Examples`}),`
`,(0,S.jsx)(t.h3,{id:`contrast-colour`,children:`Contrast colour`}),`
`,(0,S.jsx)(t.p,{children:`Use the contrast colour on a lime, orange, or yellow background.
It will make the track white and the fill black.`}),`
`,(0,S.jsx)(n,{of:g}),`
`,(0,S.jsx)(t.h3,{id:`inverse-colour`,children:`Inverse colour`}),`
`,(0,S.jsx)(t.p,{children:`Use the inverse colour on an azure, blue, green, magenta, or purple background.
It will make the track white.
Set the inverse colour on the text as well.`}),`
`,(0,S.jsx)(n,{of:m}),`
`,(0,S.jsx)(t.h2,{id:`features`,children:`Features`}),`
`,(0,S.jsx)(t.p,{children:`The fill animates when the value changes, which draws attention to the progress made.
It does not animate when the page first shows, so a form with one question per page does not appear to restart from zero on every page.`}),`
`,(0,S.jsx)(t.p,{children:`A Progress Bar takes the full width of its container and adds no space around itself.`}),`
`,(0,S.jsx)(t.h2,{id:`design`,children:`Design`}),`
`,(0,S.jsx)(t.p,{children:`The bar is a green fill on a grey track, without rounded corners.`}),`
`,(0,S.jsxs)(t.p,{children:[`We draw the fill ourselves instead of styling the `,(0,S.jsx)(t.code,{children:`<progress>`}),` element of the browser.
This keeps the bar the same in every browser and lets the fill animate.`]}),`
`,(0,S.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,S.jsxs)(t.p,{children:[`A visually hidden `,(0,S.jsx)(t.code,{children:`<progress>`}),` element carries the value and the maximum.
It takes its accessible name from the text that `,(0,S.jsx)(t.code,{children:`aria-labelledby`}),` refers to, or else from a visually hidden text, which `,(0,S.jsx)(t.code,{children:`accessibleName`}),` sets.
The fill is hidden from assistive technologies.`]}),`
`,(0,S.jsx)(t.p,{children:`Users who prefer reduced motion see the fill move to its new value without animation.
In forced colours mode, the track and the fill take system colours.
In a right-to-left layout, the fill grows from the right.
The track and the fill keep their colours in print.`}),`
`,(0,S.jsx)(t.h2,{id:`see-also`,children:`See also`}),`
`,(0,S.jsxs)(t.ul,{children:[`
`,(0,S.jsxs)(t.li,{children:[(0,S.jsx)(t.a,{href:`/docs/components-containers-progress-list--docs`,children:`Progress List`}),` – for the status of each step in a multi-step process.`]}),`
`,(0,S.jsxs)(t.li,{children:[(0,S.jsx)(t.a,{href:`/docs/components-feedback-spinner--docs`,children:`Spinner`}),` – for loading of which the progress is unknown.`]}),`
`]}),`
`,(0,S.jsx)(t.h2,{id:`design-tokens`,children:`Design tokens`}),`
`,(0,S.jsx)(f,{tokens:v})]})}function x(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,S.jsx)(t,{...e,children:(0,S.jsx)(b,{...e})}):b(e)}var S;function C(){return(C=e((()=>{S=t(),u(),o(),d(),y(),p()})))()}C();export{x as default};