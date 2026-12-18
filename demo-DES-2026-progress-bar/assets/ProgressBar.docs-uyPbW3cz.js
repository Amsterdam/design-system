import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,a as n,b as r,c as i,f as a,g as o,m as s,p as c,s as l,y as u}from"./iframe-BDXfjQ4m.js";import{n as d,t as f}from"./DesignTokensTable-D8f4rTOf.js";import{n as p,r as m,t as h}from"./ProgressBar.stories-0PTFscwK.js";var g,_;function v(){return(v=e((()=>{g={"progress-bar":{"background-color":{$value:`#d1d1d1`,$description:`A neutral grey for the part that is not completed yet. No brand colour represents this use.`,$extensions:{"nl.amsterdam.type":`color`}},"block-size":{$value:{value:1,unit:`rem`},$type:`dimension`},"transition-duration":{$value:`{ams.motion.transition.duration}`,$type:`duration`},"transition-timing-function":{$value:`{ams.motion.transition.timing-function}`,$extensions:{"nl.amsterdam.type":`transitionTimingFunction`}},fill:{"background-color":{$value:`{ams.color.progress.completed}`,$extensions:{"nl.amsterdam.type":`color`}}}}},_={ams:g}})))()}function y(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...r(),...e.components};return(0,x.jsxs)(x.Fragment,{children:[`
`,`
`,`
`,`
`,(0,x.jsx)(a,{of:p}),`
`,(0,x.jsx)(s,{}),`
`,(0,x.jsx)(i,{of:p}),`
`,(0,x.jsx)(c,{}),`
`,(0,x.jsx)(l,{}),`
`,(0,x.jsx)(t.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,(0,x.jsx)(t.h3,{id:`when-to-use`,children:`When to use`}),`
`,(0,x.jsx)(t.p,{children:`Use a Progress Bar to show how much of a process with a known total is completed.
Examples are the part of a work queue that is handled, the documents received for a case, a batch of letters being sent, or the upload of a file.`}),`
`,(0,x.jsx)(t.h3,{id:`when-not-to-use`,children:`When not to use`}),`
`,(0,x.jsxs)(t.p,{children:[`Do not use a Progress Bar when the amount of progress is unknown.
Use a `,(0,x.jsx)(t.a,{href:`/docs/components-feedback-spinner--docs`,children:`Spinner`}),` instead.
A Spinner shows that something is loading when neither the shape of the content nor the duration is known, while a Progress Bar tells users something about the process itself.`]}),`
`,(0,x.jsxs)(t.p,{children:[`Do not use a Progress Bar to show the status of a multi-step process, such as the handling of a permit application.
Use a `,(0,x.jsx)(t.a,{href:`/docs/components-containers-progress-list--docs`,children:`Progress List`}),` instead, which shows which steps are completed, current, or upcoming.`]}),`
`,(0,x.jsx)(t.p,{children:`Do not use a Progress Bar for a measurement against a limit, such as a budget that is spent or the places that are taken.
That is not progress towards an end.`}),`
`,(0,x.jsx)(t.h3,{id:`how-to-use`,children:`How to use`}),`
`,(0,x.jsxs)(t.p,{children:[`A Progress Bar is only the bar.
Put a text next to it that states the progress, for example in a `,(0,x.jsx)(t.a,{href:`/docs/components-text-paragraph--docs`,children:`Paragraph`}),` above it in a `,(0,x.jsx)(t.a,{href:`/docs/components-layout-column--docs`,children:`Column`}),`, or beside it in a `,(0,x.jsx)(t.a,{href:`/docs/components-layout-row--docs`,children:`Row`}),`.
Do not derive that text from `,(0,x.jsx)(t.code,{children:`value`}),` and `,(0,x.jsx)(t.code,{children:`max`}),` alone: say what is being counted, as in ‘12 van de 30 meldingen afgehandeld’.`]}),`
`,(0,x.jsxs)(t.p,{children:[`Give that text an `,(0,x.jsx)(t.code,{children:`id`}),` and pass it to the Progress Bar through `,(0,x.jsx)(t.code,{children:`aria-labelledby`}),`.
Screen readers then announce the text as the name of the bar.
The component passes it on to its `,(0,x.jsx)(t.code,{children:`<progress>`}),` element, as it does with every attribute except `,(0,x.jsx)(t.code,{children:`className`}),`, `,(0,x.jsx)(t.code,{children:`hidden`}),`, and `,(0,x.jsx)(t.code,{children:`style`}),`.`]}),`
`,(0,x.jsx)(t.pre,{children:(0,x.jsx)(t.code,{className:`language-tsx`,children:`<Column gap="x-small">
  <Paragraph id="report-count-label">12 van de 30 meldingen afgehandeld</Paragraph>
  <ProgressBar aria-labelledby="report-count-label" max={30} value={12} />
</Column>
`})}),`
`,(0,x.jsxs)(t.p,{children:[`Where there is no room for a visible text next to the bar, such as in a `,(0,x.jsx)(t.a,{href:`/docs/components-containers-table--docs`,children:`Table`}),`, set `,(0,x.jsx)(t.code,{children:`accessibleName`}),` instead.
The Progress Bar then carries that text for screen readers only.
Without either, the bar is named ‘Voortgang’, which tells screen reader users little: always provide one of the two.`]}),`
`,(0,x.jsx)(t.p,{children:`Only show a total if it holds true for the entire process.`}),`
`,(0,x.jsx)(t.p,{children:`A Progress Bar does not announce a change of its value.
If screen reader users should hear the change, let the page announce it with a single status message.`}),`
`,(0,x.jsx)(t.p,{children:`Use on a white background only.`}),`
`,(0,x.jsx)(t.h2,{id:`examples`,children:`Examples`}),`
`,(0,x.jsx)(t.h3,{id:`in-a-table`,children:`In a table`}),`
`,(0,x.jsxs)(t.p,{children:[`A Progress Bar in a cell of its own shows the progress of each row at a glance.
Each bar takes its name from `,(0,x.jsx)(t.code,{children:`accessibleName`}),`, because the cell holds no text.`]}),`
`,(0,x.jsx)(n,{of:h}),`
`,(0,x.jsx)(t.h2,{id:`features`,children:`Features`}),`
`,(0,x.jsx)(t.p,{children:`The fill animates when the value changes, which draws attention to the progress made.
It does not animate when the page first shows.`}),`
`,(0,x.jsx)(t.p,{children:`A Progress Bar takes the full width of its container and adds no space around itself.`}),`
`,(0,x.jsx)(t.h2,{id:`design`,children:`Design`}),`
`,(0,x.jsx)(t.p,{children:`The bar is a green fill on a grey track, without rounded corners.`}),`
`,(0,x.jsxs)(t.p,{children:[`The bar is the `,(0,x.jsx)(t.code,{children:`<progress>`}),` element of the browser, restyled.`]}),`
`,(0,x.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,x.jsxs)(t.p,{children:[`The `,(0,x.jsx)(t.code,{children:`<progress>`}),` element carries the value and the maximum.
It takes its accessible name from the text that `,(0,x.jsx)(t.code,{children:`aria-labelledby`}),` refers to, or else from a visually hidden text, which `,(0,x.jsx)(t.code,{children:`accessibleName`}),` sets.`]}),`
`,(0,x.jsx)(t.p,{children:`Users who prefer reduced motion see the fill move to its new value without animation.
In forced colours mode, the track and the fill take system colours.
In a right-to-left layout, the fill grows from the right.
The track and the fill keep their colours in print.`}),`
`,(0,x.jsx)(t.h2,{id:`see-also`,children:`See also`}),`
`,(0,x.jsxs)(t.ul,{children:[`
`,(0,x.jsxs)(t.li,{children:[(0,x.jsx)(t.a,{href:`/docs/components-containers-progress-list--docs`,children:`Progress List`}),` – for the status of each step in a multi-step process.`]}),`
`,(0,x.jsxs)(t.li,{children:[(0,x.jsx)(t.a,{href:`/docs/components-feedback-spinner--docs`,children:`Spinner`}),` – for loading of which the progress is unknown.`]}),`
`]}),`
`,(0,x.jsx)(t.h2,{id:`design-tokens`,children:`Design tokens`}),`
`,(0,x.jsx)(f,{tokens:_})]})}function b(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,x.jsx)(t,{...e,children:(0,x.jsx)(y,{...e})}):y(e)}var x;function S(){return(S=e((()=>{x=t(),u(),o(),d(),v(),m()})))()}S();export{b as default};