import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t,d as n,f as r,i,m as a,n as o,u as s}from"./blocks-CFoVnZbo.js";import{t as c}from"./jsx-runtime-BG4KOiPz.js";import{i as l,r as u}from"./react-Bg8UoiFE.js";import{n as d,t as f}from"./DesignTokensTable-DyLcRx6L.js";import{a as p,c as m,i as h,l as g,n as _,o as v,r as y,s as b,t as x}from"./FieldSet.stories-BTYNDE-F.js";var S,C;function w(){return(w=e((()=>{S={"field-set":{child:{"margin-block-end":{$value:`{ams.space.xs}`,$extensions:{"nl.amsterdam.hint":`Must be a single value: it sets a longhand property, which takes only one.`,"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}},"before-error-message":{"margin-block-end":{$value:`{ams.space.s}`,$extensions:{"nl.amsterdam.hint":`Must be a single value: it sets a longhand property, which takes only one.`,"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}}},"before-field-or-field-set":{"margin-block-end":{$value:`{ams.space.m}`,$extensions:{"nl.amsterdam.hint":`Must be a single value: it sets a longhand property, which takes only one.`,"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}}},"between-fields-and-field-sets":{"margin-block-end":{$value:`{ams.space.l}`,$extensions:{"nl.amsterdam.hint":`Must be a single value: it sets a longhand property, which takes only one.`,"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}}}},invalid:{"border-inline-start":{$value:`{ams.border.width.l} solid {ams.color.feedback.error}`,$extensions:{"nl.amsterdam.type":`border`}},"padding-inline-start":{$value:`{ams.space.m}`,$extensions:{"nl.amsterdam.hint":`Must be a single value: it sets a longhand property, which takes only one.`,"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}}},legend:{"margin-block-end":{$deprecated:"Whitespace is now applied through the `ams.field-set.child.*` tokens. Will be removed on or after 2026-07-09.",$value:`{ams.space.s}`,$extensions:{"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}},color:{$value:`{ams.color.text.default}`,$extensions:{"nl.amsterdam.type":`color`}},"font-family":{$value:`{ams.typography.font-family}`,$extensions:{"nl.amsterdam.type":`fontFamily`}},"font-size":{$value:`{ams.typography.heading.3.font-size}`,$extensions:{"nl.amsterdam.type":`fontSize`}},"font-weight":{$value:`{ams.typography.heading.font-weight}`,$extensions:{"nl.amsterdam.type":`fontWeight`}},"line-height":{$value:`{ams.typography.heading.3.line-height}`,$extensions:{"nl.amsterdam.subtype":`lineHeight`,"nl.amsterdam.type":`number`}},"text-wrap":{$value:`{ams.typography.heading.text-wrap}`,$extensions:{"nl.amsterdam.type":`textWrap`}},"in-fieldset":{"font-weight":{$value:`{ams.typography.body-text.font-weight}`,$extensions:{"nl.amsterdam.type":`fontWeight`}}}}}},C={ams:S}})))()}function T(e){let a={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...l(),...e.components};return(0,D.jsxs)(D.Fragment,{children:[`
`,`
`,`
`,`
`,(0,D.jsx)(s,{of:_}),`
`,(0,D.jsx)(r,{}),`
`,(0,D.jsx)(t,{of:_}),`
`,(0,D.jsx)(n,{}),`
`,(0,D.jsx)(i,{}),`
`,(0,D.jsx)(a.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,(0,D.jsx)(a.h3,{id:`when-to-use`,children:`When to use`}),`
`,(0,D.jsxs)(a.p,{children:[`Group a collection of `,(0,D.jsx)(a.a,{href:`/docs/components-forms-radio--docs`,children:`Radio`}),` buttons or `,(0,D.jsx)(a.a,{href:`/docs/components-forms-checkbox--docs`,children:`Checkboxes`}),` into a Field Set.
This allows them to share a label, description, and error message, while each option still has its own label.`]}),`
`,(0,D.jsx)(a.p,{children:`A Field Set can also express the relation between a group of inputs or other controls.
For instance, you might want to group several text inputs into one Field Set when requesting an address or various parts of a name.`}),`
`,(0,D.jsx)(a.h3,{id:`when-not-to-use`,children:`When not to use`}),`
`,(0,D.jsxs)(a.p,{children:[`Use a `,(0,D.jsx)(a.a,{href:`/docs/components-forms-field--docs`,children:`Field`}),` to wrap a single input instead.`]}),`
`,(0,D.jsx)(a.h3,{id:`how-to-use`,children:`How to use`}),`
`,(0,D.jsxs)(a.p,{children:[`Mark a Field Set as `,(0,D.jsx)(a.code,{children:`optional`}),` only for a list of Radios or Checkboxes, and if selecting any option is not necessary.`]}),`
`,(0,D.jsx)(a.h2,{id:`examples`,children:`Examples`}),`
`,(0,D.jsx)(a.h3,{id:`with-description`,children:`With description`}),`
`,(0,D.jsxs)(a.p,{children:[`A Field Set can have a description.
Make sure to connect this description to the Field Set or a specific input,
otherwise this won’t be read by a screen reader.
Add an `,(0,D.jsx)(a.code,{children:`aria-describedby`}),` attribute to the Field Set
and provide the `,(0,D.jsx)(a.code,{children:`id`}),` of the describing element as its value.`]}),`
`,(0,D.jsxs)(a.p,{children:[`Do not use rich text (such as links or lists) in descriptions. `,(0,D.jsx)(a.a,{href:`/docs/components-forms-field--docs#no-rich-text`,children:`Find out why`}),`.`]}),`
`,(0,D.jsx)(o,{of:p}),`
`,(0,D.jsx)(a.h3,{id:`with-hint`,children:`With Hint`}),`
`,(0,D.jsxs)(a.p,{children:[`A Field Set can indicate whether all of the inputs it contains are optional or required.
Make sure to add `,(0,D.jsx)(a.code,{children:`aria-required`}),` to `,(0,D.jsx)(`em`,{children:`all`}),` form elements in the Field Set when they are required.`]}),`
`,(0,D.jsx)(o,{of:b}),`
`,(0,D.jsx)(a.h3,{id:`with-heading-in-legend`,children:`With Heading in Legend`}),`
`,(0,D.jsxs)(a.p,{children:[`If the Field Set holds the only question on the page, its Legend serves as the main heading as well.
Set `,(0,D.jsx)(a.code,{children:`legendIsPageHeading`}),` to include an `,(0,D.jsx)(a.code,{children:`h1`}),` element to reflect this.`]}),`
`,(0,D.jsx)(o,{of:v}),`
`,(0,D.jsx)(a.h3,{id:`with-validation`,children:`With validation`}),`
`,(0,D.jsxs)(a.p,{children:[`Mark a Field Set as invalid only when it asks one question, such as a list of Checkboxes or Radios.
When it groups several questions, mark the `,(0,D.jsx)(a.a,{href:`/docs/components-forms-field--docs`,children:`Field`}),` of each input that has an error instead.
Use an `,(0,D.jsx)(a.a,{href:`/docs/components-forms-error-message--docs`,children:`Error Message`}),` to describe each error.
Make sure to connect the Error Message to the correct input in the Field Set,
otherwise it won’t be read by a screen reader.
Add an `,(0,D.jsx)(a.code,{children:`aria-describedby`}),` attribute to the input and provide the `,(0,D.jsx)(a.code,{children:`id`}),` of Error Message as its value.`]}),`
`,(0,D.jsxs)(a.p,{children:[`Do not use rich text (such as links or lists) in an Error Message. `,(0,D.jsx)(a.a,{href:`/docs/components-forms-error-message--docs#no-rich-text`,children:`Find out why`}),`.`]}),`
`,(0,D.jsx)(o,{of:m}),`
`,(0,D.jsx)(a.h3,{id:`disabled`,children:`Disabled`}),`
`,(0,D.jsx)(a.p,{children:`A disabled Field Set disables every form control it contains, in a single attribute rather than one per control.`}),`
`,(0,D.jsxs)(a.p,{children:[`The Field Set itself keeps its appearance: the legend and the labels stay in their usual colour.
Each control inside shows that it is unavailable in its own way, so a `,(0,D.jsx)(a.a,{href:`/docs/components-forms-text-input--docs`,children:`Text Input`}),` takes the same grey fill and grey text it has when it is disabled on its own.`]}),`
`,(0,D.jsx)(o,{of:x}),`
`,(0,D.jsx)(a.h3,{id:`in-a-field-set`,children:`In a Field Set`}),`
`,(0,D.jsxs)(a.p,{children:[`A Field Set can be nested inside another Field Set.
Use the `,(0,D.jsx)(a.code,{children:`inFieldSet`}),` prop to show the legend in a lighter style.`]}),`
`,(0,D.jsx)(o,{of:y}),`
`,(0,D.jsx)(a.h3,{id:`in-a-field-set-with-validation`,children:`In a Field Set with validation`}),`
`,(0,D.jsxs)(a.p,{children:[`Mark only the Field Set that holds the error as invalid, not the one around it.
Give it an `,(0,D.jsx)(a.a,{href:`/docs/components-forms-error-message--docs`,children:`Error Message`}),` that says what is wrong, and connect it to the Field Set `,(0,D.jsx)(a.a,{href:`/docs/components-forms-checkbox--docs#with-validation`,children:`as the Checkbox docs explain`}),`.`]}),`
`,(0,D.jsx)(o,{of:h}),`
`,(0,D.jsx)(a.h2,{id:`features`,children:`Features`}),`
`,(0,D.jsx)(a.p,{children:`There’s no need to add white space between the children of a Field Set.
The component does this automatically.`}),`
`,(0,D.jsx)(a.h2,{id:`design`,children:`Design`}),`
`,(0,D.jsx)(a.p,{children:`The spacing between the children of a Field Set climbs in four steps.
Ordinary children sit close together; the element before an Error Message gets more room; the element before a nested Field or Field Set more again; and two of those in a row are furthest apart.
Depth in a form is expressed by white space rather than by boxes or rules, so the more a Field Set holds, the more clearly its parts separate.`}),`
`,(0,D.jsx)(a.p,{children:`Browsers that cannot express those conditions fall back to the smallest gap everywhere, which is acceptable: the order still reads correctly, only the grouping is flatter.`}),`
`,(0,D.jsx)(a.p,{children:`The legend loses the notch a browser normally cuts for it in the border, because there is no border to cut.
It is laid out so that a border would pass around it rather than through it, which keeps the option open for a theme that draws one.`}),`
`,(0,D.jsxs)(a.p,{children:[`An invalid Field Set is marked by a red rule along its leading edge and indented away from it, the same way a `,(0,D.jsx)(a.a,{href:`/docs/components-forms-field--docs`,children:`Field`}),` is.`]}),`
`,(0,D.jsxs)(a.p,{children:[`A Field Set does not grow to fit an input that asks for a width of its own, such as a Text Input with a `,(0,D.jsx)(a.code,{children:`size`}),` attribute.
Without that, a single wide field would stretch the whole group and the layout around it.`]}),`
`,(0,D.jsx)(a.p,{children:`In print, a Field Set is never split across two pages.`}),`
`,(0,D.jsx)(a.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,D.jsxs)(a.p,{children:[`A Field Set has the implicit ARIA role `,(0,D.jsx)(a.code,{children:`group`}),`.
Set `,(0,D.jsx)(a.code,{children:`role="radiogroup"`}),` when it groups `,(0,D.jsx)(a.a,{href:`/docs/components-forms-radio--docs`,children:`Radio`}),` buttons, so that screen readers announce it as a radio group.
That role also permits `,(0,D.jsx)(a.code,{children:`aria-required`}),` on the Field Set, which the `,(0,D.jsx)(a.code,{children:`group`}),` role does not allow.`]}),`
`,(0,D.jsx)(a.p,{children:`The legend names that group, and screen readers repeat it before each option inside it.
Someone moving from one Radio to the next therefore hears which question they are answering, not just the answer they are on.`}),`
`,(0,D.jsxs)(a.p,{children:[(0,D.jsx)(a.code,{children:`legendIsPageHeading`}),` wraps the legend in an `,(0,D.jsx)(a.code,{children:`h1`}),` rather than replacing it, so the same words serve as the heading of the page and as the name of the group.`]}),`
`,(0,D.jsx)(a.h2,{id:`see-also`,children:`See also`}),`
`,(0,D.jsxs)(a.ul,{children:[`
`,(0,D.jsxs)(a.li,{children:[(0,D.jsx)(a.a,{href:`/docs/components-forms-field--docs`,children:`Field`}),` – wraps a single input.`]}),`
`,(0,D.jsxs)(a.li,{children:[(0,D.jsx)(a.a,{href:`/docs/components-forms-radio--docs`,children:`Radio`}),` – one of the inputs typically grouped in a Field Set.`]}),`
`,(0,D.jsxs)(a.li,{children:[(0,D.jsx)(a.a,{href:`/docs/components-forms-checkbox--docs`,children:`Checkbox`}),` – one of the inputs typically grouped in a Field Set.`]}),`
`,(0,D.jsxs)(a.li,{children:[(0,D.jsx)(a.a,{href:`/docs/components-forms-known-date-input--docs`,children:`Known Date Input`}),` – a set of fields for one date, which a Field Set gathers under a single question.`]}),`
`]}),`
`,(0,D.jsx)(a.h2,{id:`design-tokens`,children:`Design tokens`}),`
`,(0,D.jsx)(f,{tokens:C})]})}function E(e={}){let{wrapper:t}={...l(),...e.components};return t?(0,D.jsx)(t,{...e,children:(0,D.jsx)(T,{...e})}):T(e)}var D;function O(){return(O=e((()=>{D=c(),u(),a(),d(),w(),g()})))()}O();export{E as default};