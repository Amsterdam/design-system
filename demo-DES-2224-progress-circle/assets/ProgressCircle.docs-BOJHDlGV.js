import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,a as n,b as r,c as i,f as a,g as o,m as s,p as c,s as l,y as u}from"./iframe-8g3qMr2f.js";import{n as d,t as f}from"./DesignTokensTable-DkzKUPzU.js";import{a as p,i as m,n as h,o as g,r as _,t as v}from"./ProgressCircle.stories-DFt960mL.js";var y,b;function x(){return(x=e((()=>{y={"progress-circle":{color:{$value:`{ams.color.text.default}`,$extensions:{"nl.amsterdam.type":`color`}},"font-family":{$value:`{ams.typography.font-family}`,$type:`fontFamily`},"font-size":{$value:`{ams.typography.body-text.font-size}`,$extensions:{"nl.amsterdam.type":`fontSize`}},"font-weight":{$value:`{ams.typography.body-text.font-weight}`,$type:`fontWeight`},"inline-size":{$value:{value:4.5,unit:`rem`},$type:`dimension`,$description:`The diameter of the circle.`},"line-height":{$value:`{ams.typography.body-text.line-height}`,$extensions:{"nl.amsterdam.subtype":`lineHeight`},$type:`number`},"stroke-width":{$value:{value:.75,unit:`rem`},$type:`dimension`},"transition-duration":{$value:`0.3s`,$type:`duration`},"transition-timing-function":{$value:`ease`,$extensions:{"nl.amsterdam.type":`transitionTimingFunction`}},fill:{stroke:{$value:`{ams.color.progress.completed}`,$extensions:{"nl.amsterdam.type":`color`}}},track:{stroke:{$value:`#d1d1d1`,$description:`A neutral grey for the part that is not completed yet. No brand colour represents this use.`,$extensions:{"nl.amsterdam.type":`color`}}},small:{"font-size":{$value:`{ams.typography.body-text.small.font-size}`,$extensions:{"nl.amsterdam.type":`fontSize`}},"inline-size":{$value:{value:3,unit:`rem`},$type:`dimension`},"line-height":{$value:`{ams.typography.body-text.small.line-height}`,$extensions:{"nl.amsterdam.subtype":`lineHeight`},$type:`number`},"stroke-width":{$value:{value:.5,unit:`rem`},$type:`dimension`}},large:{"font-size":{$value:`{ams.typography.body-text.x-large.font-size}`,$extensions:{"nl.amsterdam.type":`fontSize`}},"inline-size":{$value:{value:6,unit:`rem`},$type:`dimension`},"line-height":{$value:`{ams.typography.body-text.x-large.line-height}`,$extensions:{"nl.amsterdam.subtype":`lineHeight`},$type:`number`},"stroke-width":{$value:{value:1,unit:`rem`},$type:`dimension`}},contrast:{fill:{stroke:{$value:`{ams.color.text.default}`,$extensions:{"nl.amsterdam.hint":`Uses a text colour: no brand colour represents a fill on a light coloured background.`,"nl.amsterdam.type":`color`}}},track:{stroke:{$value:`{ams.color.background.default}`,$extensions:{"nl.amsterdam.type":`color`}}}},inverse:{color:{$value:`{ams.color.text.inverse}`,$extensions:{"nl.amsterdam.type":`color`}},track:{stroke:{$value:`{ams.color.background.default}`,$extensions:{"nl.amsterdam.type":`color`}}}}}},b={ams:y}})))()}function S(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...r(),...e.components};return(0,w.jsxs)(w.Fragment,{children:[`
`,`
`,`
`,`
`,(0,w.jsx)(a,{of:m}),`
`,(0,w.jsx)(s,{}),`
`,(0,w.jsx)(i,{of:m}),`
`,(0,w.jsx)(c,{}),`
`,(0,w.jsx)(l,{}),`
`,(0,w.jsx)(t.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,(0,w.jsx)(t.h3,{id:`when-to-use`,children:`When to use`}),`
`,(0,w.jsx)(t.p,{children:`Use a Progress Circle to show how much of a process with a known total is completed, where a bar does not fit.
Examples are a tile on a dashboard, a card, or a narrow column next to a text.`}),`
`,(0,w.jsx)(t.h3,{id:`when-not-to-use`,children:`When not to use`}),`
`,(0,w.jsxs)(t.p,{children:[`Use a `,(0,w.jsx)(t.a,{href:`/docs/components-feedback-progress-bar--docs`,children:`Progress Bar`}),` where there is room for one, such as in a form or a table.
A bar is easier to compare and to read precisely.`]}),`
`,(0,w.jsxs)(t.p,{children:[`Do not use a Progress Circle when the amount of progress is unknown.
Use a `,(0,w.jsx)(t.a,{href:`/docs/components-feedback-spinner--docs`,children:`Spinner`}),` instead.`]}),`
`,(0,w.jsxs)(t.p,{children:[`Do not use a Progress Circle to show the status of a multi-step process, such as the handling of a permit application.
Use a `,(0,w.jsx)(t.a,{href:`/docs/components-containers-progress-list--docs`,children:`Progress List`}),` instead.`]}),`
`,(0,w.jsx)(t.p,{children:`Do not use a Progress Circle for a measurement against a limit, such as a budget that is spent or the places that are taken.
That is not progress towards an end.`}),`
`,(0,w.jsx)(t.h3,{id:`how-to-use`,children:`How to use`}),`
`,(0,w.jsxs)(t.p,{children:[`The circle shows the current value, but not what is being counted or the total.
Always put a text next to it that says both, as in ‘12 van de 30 meldingen afgehandeld’, for example in a `,(0,w.jsx)(t.a,{href:`/docs/components-text-paragraph--docs`,children:`Paragraph`}),` beside it in a `,(0,w.jsx)(t.a,{href:`/docs/components-layout-row--docs`,children:`Row`}),`.`]}),`
`,(0,w.jsxs)(t.p,{children:[`Give that text an `,(0,w.jsx)(t.code,{children:`id`}),` and pass it to the Progress Circle through `,(0,w.jsx)(t.code,{children:`aria-labelledby`}),`.
Screen readers then announce the text as the name of the circle.`]}),`
`,(0,w.jsx)(t.pre,{children:(0,w.jsx)(t.code,{className:`language-tsx`,children:`<Row alignVertical="center" gap="small">
  <ProgressCircle aria-labelledby="report-count-label" max={30} value={12} />
  <Paragraph id="report-count-label">12 van de 30 meldingen afgehandeld</Paragraph>
</Row>
`})}),`
`,(0,w.jsxs)(t.p,{children:[`Where the text is not next to the circle, set `,(0,w.jsx)(t.code,{children:`accessibleName`}),` instead.
The Progress Circle then carries that text for screen readers only.
Without either, the circle is named ‘Voortgang’, which tells screen reader users little: always provide one of the two.`]}),`
`,(0,w.jsx)(t.p,{children:`Up to three digits fit inside the default and large sizes, and up to two inside the small size.
Choose another unit or a Progress Bar for larger numbers.`}),`
`,(0,w.jsx)(t.p,{children:`Only show a total if it holds true for the entire process.`}),`
`,(0,w.jsx)(t.p,{children:`A Progress Circle does not announce a change of its value.
If screen reader users should hear the change, let the page announce it with a single status message.`}),`
`,(0,w.jsx)(t.h2,{id:`examples`,children:`Examples`}),`
`,(0,w.jsx)(t.h3,{id:`small-size`,children:`Small size`}),`
`,(0,w.jsx)(n,{of:p}),`
`,(0,w.jsx)(t.h3,{id:`large-size`,children:`Large size`}),`
`,(0,w.jsx)(n,{of:_}),`
`,(0,w.jsx)(t.h3,{id:`contrast-colour`,children:`Contrast colour`}),`
`,(0,w.jsx)(t.p,{children:`Use the contrast colour on a lime, orange, or yellow background.
It will make the track white and the fill black.`}),`
`,(0,w.jsx)(n,{of:v}),`
`,(0,w.jsx)(t.h3,{id:`inverse-colour`,children:`Inverse colour`}),`
`,(0,w.jsx)(t.p,{children:`Use the inverse colour on an azure, blue, green, magenta, or purple background.
It will make the track and the value white.
Set the inverse colour on the text as well.`}),`
`,(0,w.jsx)(n,{of:h}),`
`,(0,w.jsx)(t.h2,{id:`features`,children:`Features`}),`
`,(0,w.jsxs)(t.p,{children:[`The circle shows the value, formatted in Dutch and limited to the range from 0 to `,(0,w.jsx)(t.code,{children:`max`}),`.`]}),`
`,(0,w.jsx)(t.p,{children:`The fill animates when the value changes, which draws attention to the progress made.
It does not animate when the page first shows.`}),`
`,(0,w.jsx)(t.p,{children:`A Progress Circle adds no space around itself.`}),`
`,(0,w.jsx)(t.h2,{id:`design`,children:`Design`}),`
`,(0,w.jsx)(t.p,{children:`The circle is a green fill on a grey track, like the Progress Bar.
The line has square ends, matching the square corners of the bar.`}),`
`,(0,w.jsx)(t.p,{children:`The fill starts at the top and runs clockwise, also in a right-to-left layout, like the hands of a clock.`}),`
`,(0,w.jsx)(t.p,{children:`Each size sets the diameter, the thickness of the line and the size of the value together, so the value keeps its room inside the ring.`}),`
`,(0,w.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,w.jsxs)(t.p,{children:[`A visually hidden `,(0,w.jsx)(t.code,{children:`<progress>`}),` element carries the value and the maximum.
It takes its accessible name from the text that `,(0,w.jsx)(t.code,{children:`aria-labelledby`}),` refers to, or else from a visually hidden text, which `,(0,w.jsx)(t.code,{children:`accessibleName`}),` sets.
The ring and the visible value are hidden from screen readers, so the value is announced once.`]}),`
`,(0,w.jsx)(t.p,{children:`Users who prefer reduced motion see the fill move to its new value without animation.
In forced colours mode, the track and the fill take system colours.
The track and the fill keep their colours in print.`}),`
`,(0,w.jsx)(t.h2,{id:`see-also`,children:`See also`}),`
`,(0,w.jsxs)(t.ul,{children:[`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.a,{href:`/docs/components-feedback-progress-bar--docs`,children:`Progress Bar`}),` – for progress where there is room for a bar.`]}),`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.a,{href:`/docs/components-containers-progress-list--docs`,children:`Progress List`}),` – for the status of each step in a multi-step process.`]}),`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.a,{href:`/docs/components-feedback-spinner--docs`,children:`Spinner`}),` – for loading of which the progress is unknown.`]}),`
`]}),`
`,(0,w.jsx)(t.h2,{id:`design-tokens`,children:`Design tokens`}),`
`,(0,w.jsx)(f,{tokens:b})]})}function C(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,w.jsx)(t,{...e,children:(0,w.jsx)(S,{...e})}):S(e)}var w;function T(){return(T=e((()=>{w=t(),u(),o(),d(),x(),g()})))()}T();export{C as default};