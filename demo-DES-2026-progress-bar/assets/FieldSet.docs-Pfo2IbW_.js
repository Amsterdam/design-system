import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,a as n,b as r,c as i,f as a,g as o,m as s,p as c,s as l,y as u}from"./iframe-Dy6A6C26.js";import{n as d,t as f}from"./DesignTokensTable-C1Qcg4Ja.js";import{a as p,c as m,i as h,l as g,n as _,o as v,r as y,s as b,t as x,u as S}from"./FieldSet.stories-CNIGfZAR.js";var C,w;function T(){return(T=e((()=>{C={"field-set":{child:{"margin-block-end":{$value:`{ams.space.xs}`,$extensions:{"nl.amsterdam.hint":`Must be a single value: it sets a longhand property, which takes only one.`,"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}},"before-error-message":{"margin-block-end":{$value:`{ams.space.s}`,$extensions:{"nl.amsterdam.hint":`Must be a single value: it sets a longhand property, which takes only one.`,"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}}},"before-field-or-field-set":{"margin-block-end":{$value:`{ams.space.m}`,$extensions:{"nl.amsterdam.hint":`Must be a single value: it sets a longhand property, which takes only one.`,"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}}},"between-fields-and-field-sets":{"margin-block-end":{$value:`{ams.space.l}`,$extensions:{"nl.amsterdam.hint":`Must be a single value: it sets a longhand property, which takes only one.`,"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}}}},invalid:{"border-inline-start":{$value:`{ams.border.width.l} solid {ams.color.feedback.error}`,$extensions:{"nl.amsterdam.type":`border`}},"padding-inline-start":{$value:`{ams.space.m}`,$extensions:{"nl.amsterdam.hint":`Must be a single value: it sets a longhand property, which takes only one.`,"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}}},legend:{"margin-block-end":{$deprecated:"Whitespace is now applied through the `ams.field-set.child.*` tokens. Will be removed on or after 2026-07-09.",$value:`{ams.space.s}`,$extensions:{"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}},color:{$value:`{ams.color.text.default}`,$extensions:{"nl.amsterdam.type":`color`}},"font-family":{$value:`{ams.typography.font-family}`,$extensions:{"nl.amsterdam.type":`fontFamily`}},"font-size":{$value:`{ams.typography.heading.3.font-size}`,$extensions:{"nl.amsterdam.type":`fontSize`}},"font-weight":{$value:`{ams.typography.heading.font-weight}`,$extensions:{"nl.amsterdam.type":`fontWeight`}},"line-height":{$value:`{ams.typography.heading.3.line-height}`,$extensions:{"nl.amsterdam.subtype":`lineHeight`,"nl.amsterdam.type":`number`}},"text-wrap":{$value:`{ams.typography.heading.text-wrap}`,$extensions:{"nl.amsterdam.type":`textWrap`}},"in-fieldset":{"font-weight":{$value:`{ams.typography.body-text.font-weight}`,$extensions:{"nl.amsterdam.type":`fontWeight`}}}}}},w={ams:C}})))()}function E(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...r(),...e.components};return(0,O.jsxs)(O.Fragment,{children:[`
`,`
`,`
`,`
`,(0,O.jsx)(a,{of:_}),`
`,(0,O.jsx)(s,{}),`
`,(0,O.jsx)(i,{of:_}),`
`,(0,O.jsx)(c,{}),`
`,(0,O.jsx)(l,{}),`
`,(0,O.jsx)(t.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,(0,O.jsx)(t.h3,{id:`when-to-use`,children:`When to use`}),`
`,(0,O.jsxs)(t.p,{children:[`Group a collection of `,(0,O.jsx)(t.a,{href:`/docs/components-forms-radio--docs`,children:`Radio`}),` buttons or `,(0,O.jsx)(t.a,{href:`/docs/components-forms-checkbox--docs`,children:`Checkboxes`}),` into a Field Set.
This allows them to share a label, description, and error message, while each option still has its own label.`]}),`
`,(0,O.jsx)(t.p,{children:`A Field Set can also express the relation between a group of inputs or other controls.
For instance, you might want to group several text inputs into one Field Set when requesting an address or various parts of a name.`}),`
`,(0,O.jsx)(t.h3,{id:`when-not-to-use`,children:`When not to use`}),`
`,(0,O.jsxs)(t.p,{children:[`Use a `,(0,O.jsx)(t.a,{href:`/docs/components-forms-field--docs`,children:`Field`}),` to wrap a single input instead.`]}),`
`,(0,O.jsx)(t.h3,{id:`how-to-use`,children:`How to use`}),`
`,(0,O.jsxs)(t.p,{children:[`Mark a Field Set as `,(0,O.jsx)(t.code,{children:`optional`}),` only for a list of Radios or Checkboxes, and if selecting any option is not necessary.`]}),`
`,(0,O.jsx)(t.h2,{id:`examples`,children:`Examples`}),`
`,(0,O.jsx)(t.h3,{id:`with-description`,children:`With description`}),`
`,(0,O.jsxs)(t.p,{children:[`A Field Set can have a description.
Connect this description to the Field Set or a specific input so screen readers read it with the related controls.
For a list of Checkboxes, use `,(0,O.jsx)(t.code,{children:`aria-labelledby`}),`, as the `,(0,O.jsx)(t.a,{href:`/docs/components-forms-checkbox--docs#in-a-field-set`,children:`Checkbox docs explain`}),`.
Use `,(0,O.jsx)(t.code,{children:`aria-describedby`}),` for other controls.`]}),`
`,(0,O.jsxs)(t.p,{children:[`Do not use rich text (such as links or lists) in descriptions. `,(0,O.jsx)(t.a,{href:`/docs/components-forms-field--docs#no-rich-text`,children:`Find out why`}),`.`]}),`
`,(0,O.jsx)(n,{of:p}),`
`,(0,O.jsx)(t.h3,{id:`with-hint`,children:`With Hint`}),`
`,(0,O.jsxs)(t.p,{children:[`A Field Set can indicate whether its inputs are optional or required.
Use `,(0,O.jsx)(t.code,{children:`optional`}),` for a list of Checkboxes or Radios when the user does not have to select an option.
Set `,(0,O.jsx)(t.code,{children:`hint`}),` to provide a different message.
Add `,(0,O.jsx)(t.code,{children:`aria-required="true"`}),` to each form element in the Field Set when it is required.`]}),`
`,(0,O.jsx)(n,{of:b}),`
`,(0,O.jsx)(t.h3,{id:`with-heading-in-legend`,children:`With Heading in Legend`}),`
`,(0,O.jsxs)(t.p,{children:[`If the Field Set holds the only question on the page, its Legend serves as the main heading as well.
Set `,(0,O.jsx)(t.code,{children:`legendIsPageHeading`}),` to include an `,(0,O.jsx)(t.code,{children:`h1`}),` element to reflect this.`]}),`
`,(0,O.jsx)(n,{of:v}),`
`,(0,O.jsx)(t.h3,{id:`with-validation`,children:`With validation`}),`
`,(0,O.jsxs)(t.p,{children:[`Mark a Field Set as invalid only when it asks one question, such as a list of Checkboxes or Radios.
When it groups several questions, mark the `,(0,O.jsx)(t.a,{href:`/docs/components-forms-field--docs`,children:`Field`}),` of each input that has an error instead.
Use an `,(0,O.jsx)(t.a,{href:`/docs/components-forms-error-message--docs`,children:`Error Message`}),` to explain what went wrong and how to fix it.
For a group of Checkboxes, connect the Error Message to the Field Set with `,(0,O.jsx)(t.code,{children:`aria-labelledby`}),`, as the `,(0,O.jsx)(t.a,{href:`/docs/components-forms-checkbox--docs#in-a-field-set-with-validation`,children:`Checkbox docs explain`}),`.
For other controls, connect it to the relevant input with `,(0,O.jsx)(t.code,{children:`aria-describedby`}),`.`]}),`
`,(0,O.jsxs)(t.p,{children:[`Do not use rich text (such as links or lists) in an Error Message. `,(0,O.jsx)(t.a,{href:`/docs/components-forms-error-message--docs#no-rich-text`,children:`Find out why`}),`.`]}),`
`,(0,O.jsx)(n,{of:g}),`
`,(0,O.jsx)(t.h3,{id:`disabled`,children:`Disabled`}),`
`,(0,O.jsx)(t.p,{children:`A disabled Field Set disables every form control it contains, in a single attribute rather than one per control.`}),`
`,(0,O.jsx)(t.p,{children:`The Field Set itself keeps its appearance: the legend and the labels stay in their usual colour.
Each Checkbox inside shows that it is unavailable in its own way.`}),`
`,(0,O.jsx)(n,{of:x}),`
`,(0,O.jsx)(t.h3,{id:`with-name-fields`,children:`With name fields`}),`
`,(0,O.jsx)(t.p,{children:`A Field Set can group related text inputs that make up a name.`}),`
`,(0,O.jsx)(n,{of:m}),`
`,(0,O.jsx)(t.h3,{id:`in-a-field-set`,children:`In a Field Set`}),`
`,(0,O.jsxs)(t.p,{children:[`A Field Set can be nested inside another Field Set.
Use the `,(0,O.jsx)(t.code,{children:`inFieldSet`}),` prop to show the legend in a lighter style.`]}),`
`,(0,O.jsx)(n,{of:y}),`
`,(0,O.jsx)(t.h3,{id:`in-a-field-set-with-validation`,children:`In a Field Set with validation`}),`
`,(0,O.jsxs)(t.p,{children:[`Mark only the Field Set that holds the error as invalid, not the one around it.
Give it an `,(0,O.jsx)(t.a,{href:`/docs/components-forms-error-message--docs`,children:`Error Message`}),` that says what is wrong, and connect it to the Field Set `,(0,O.jsx)(t.a,{href:`/docs/components-forms-radio--docs#with-validation`,children:`as the Radio docs explain`}),`.`]}),`
`,(0,O.jsx)(n,{of:h}),`
`,(0,O.jsx)(t.h2,{id:`features`,children:`Features`}),`
`,(0,O.jsx)(t.p,{children:`There’s no need to add white space between the children of a Field Set.
The component does this automatically.`}),`
`,(0,O.jsx)(t.h2,{id:`design`,children:`Design`}),`
`,(0,O.jsx)(t.p,{children:`The spacing between the children of a Field Set climbs in four steps.
Ordinary children sit close together; the element before an Error Message gets more room; the element before a nested Field or Field Set more again; and two of those in a row are furthest apart.
Depth in a form is expressed by white space rather than by boxes or rules, so the more a Field Set holds, the more clearly its parts separate.`}),`
`,(0,O.jsx)(t.p,{children:`Browsers that cannot express those conditions fall back to the smallest gap everywhere, which is acceptable: the order still reads correctly, only the grouping is flatter.`}),`
`,(0,O.jsx)(t.p,{children:`The legend loses the notch a browser normally cuts for it in the border, because there is no border to cut.
It is laid out so that a border would pass around it rather than through it, which keeps the option open for a theme that draws one.`}),`
`,(0,O.jsxs)(t.p,{children:[`An invalid Field Set is marked by a red rule along its leading edge and indented away from it, the same way a `,(0,O.jsx)(t.a,{href:`/docs/components-forms-field--docs`,children:`Field`}),` is.`]}),`
`,(0,O.jsxs)(t.p,{children:[`A Field Set does not grow to fit an input that asks for a width of its own, such as a Text Input with a `,(0,O.jsx)(t.code,{children:`size`}),` attribute.
Without that, a single wide field would stretch the whole group and the layout around it.`]}),`
`,(0,O.jsx)(t.p,{children:`In print, a Field Set is never split across two pages.`}),`
`,(0,O.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,O.jsxs)(t.p,{children:[`A Field Set has the implicit ARIA role `,(0,O.jsx)(t.code,{children:`group`}),`.
Set `,(0,O.jsx)(t.code,{children:`role="radiogroup"`}),` when it groups `,(0,O.jsx)(t.a,{href:`/docs/components-forms-radio--docs`,children:`Radio`}),` buttons, so that screen readers announce it as a radio group.
That role also permits `,(0,O.jsx)(t.code,{children:`aria-required`}),` on the Field Set, which the `,(0,O.jsx)(t.code,{children:`group`}),` role does not allow.`]}),`
`,(0,O.jsx)(t.p,{children:`The legend names that group, and screen readers repeat it before each option inside it.
Someone moving from one Radio to the next therefore hears which question they are answering, not just the answer they are on.`}),`
`,(0,O.jsxs)(t.p,{children:[(0,O.jsx)(t.code,{children:`legendIsPageHeading`}),` wraps the legend in an `,(0,O.jsx)(t.code,{children:`h1`}),` rather than replacing it, so the same words serve as the heading of the page and as the name of the group.`]}),`
`,(0,O.jsx)(t.h2,{id:`see-also`,children:`See also`}),`
`,(0,O.jsxs)(t.ul,{children:[`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.a,{href:`/docs/components-forms-field--docs`,children:`Field`}),` – wraps a single input.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.a,{href:`/docs/components-forms-radio--docs`,children:`Radio`}),` – one of the inputs typically grouped in a Field Set.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.a,{href:`/docs/components-forms-checkbox--docs`,children:`Checkbox`}),` – one of the inputs typically grouped in a Field Set.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.a,{href:`/docs/components-forms-known-date-input--docs`,children:`Known Date Input`}),` – a set of fields for one date, which a Field Set gathers under a single question.`]}),`
`]}),`
`,(0,O.jsx)(t.h2,{id:`design-tokens`,children:`Design tokens`}),`
`,(0,O.jsx)(f,{tokens:w})]})}function D(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,O.jsx)(t,{...e,children:(0,O.jsx)(E,{...e})}):E(e)}var O;function k(){return(k=e((()=>{O=t(),u(),o(),d(),T(),S()})))()}k();export{D as default};