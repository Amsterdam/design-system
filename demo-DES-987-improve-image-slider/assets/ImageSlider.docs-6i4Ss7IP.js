import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,a as n,b as r,c as i,f as a,g as o,m as s,p as c,s as l,y as u}from"./iframe-CYm6YlJ_.js";import{n as d,t as f}from"./DesignTokensTable-BrjpK1R3.js";import{i as p,n as m,r as h,t as g}from"./ImageSlider.stories-Dk-c-rQ8.js";var _,v;function y(){return(y=e((()=>{_={"image-slider":{gap:{$value:`{ams.space.xs}`,$extensions:{"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}},slide:{"outline-offset":{$value:{value:-.25,unit:`rem`},$description:`Negative, so the focus outline is drawn inside the slide, where the scroller does not clip it.`,$extensions:{"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}}},scroller:{gap:{$value:`{ams.space.xs}`,$extensions:{"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}},"outline-offset":{$deprecated:`The scroller is no longer focusable, so it has no outline to offset. Will be removed on or after NEXT_REMOVAL_DATE.`,$value:`{ams.focus.outline-offset}`,$extensions:{"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}}},thumbnails:{gap:{$value:`{ams.space.xs}`,$extensions:{"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}},thumbnail:{"background-color":{$value:`transparent`,$type:`color`},"background-position":{$value:`center`,$extensions:{"nl.amsterdam.type":`backgroundPosition`}},cursor:{$value:`{ams.cursor.interactive}`,$extensions:{"nl.amsterdam.type":`cursor`}},opacity:{$value:`40%`,$extensions:{"nl.amsterdam.type":`opacity`}},"outline-offset":{$value:`{ams.focus.outline-offset}`,$extensions:{"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}},"in-view":{opacity:{$value:`100%`,$extensions:{"nl.amsterdam.type":`opacity`}}},hover:{opacity:{$value:`100%`,$extensions:{"nl.amsterdam.type":`opacity`}}}}},figure:{"margin-block-end":{$value:`{ams.space.m}`,$extensions:{"nl.amsterdam.hint":`Must be a single value: it sets a longhand property, which takes only one.`,"nl.amsterdam.subtype":`space`,"nl.amsterdam.type":`dimension`}}}}},v={ams:_}})))()}function b(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...r(),...e.components};return(0,S.jsxs)(S.Fragment,{children:[`
`,`
`,`
`,`
`,(0,S.jsx)(a,{of:g}),`
`,(0,S.jsx)(s,{}),`
`,(0,S.jsx)(i,{of:g}),`
`,(0,S.jsx)(c,{}),`
`,(0,S.jsx)(l,{}),`
`,(0,S.jsx)(t.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,(0,S.jsx)(t.h3,{id:`when-to-use`,children:`When to use`}),`
`,(0,S.jsx)(t.p,{children:`Use an Image Slider for a series of images that belong together.`}),`
`,(0,S.jsx)(t.h3,{id:`when-not-to-use`,children:`When not to use`}),`
`,(0,S.jsx)(t.p,{children:`Assume that some or many users will not navigate between the slides and only see the first image.
Display all images separately if you want each of them to receive attention.`}),`
`,(0,S.jsx)(t.h3,{id:`how-to-use`,children:`How to use`}),`
`,(0,S.jsxs)(t.p,{children:[`Each entry in `,(0,S.jsx)(t.code,{children:`images`}),` accepts the props of an `,(0,S.jsx)(t.a,{href:`/docs/components-media-image--docs`,children:`Image`}),`, such as `,(0,S.jsx)(t.code,{children:`aspectRatio`}),` and `,(0,S.jsx)(t.code,{children:`srcSet`}),`, plus an optional `,(0,S.jsx)(t.code,{children:`caption`}),`.
Every image needs its own `,(0,S.jsx)(t.code,{children:`alt`}),`.`]}),`
`,(0,S.jsxs)(t.p,{children:[`Provide `,(0,S.jsx)(t.code,{children:`accessibleName`}),` to give the Image Slider a meaningful name for screen reader users.
If skipped, the slider uses the generic label ‘Afbeeldingen’.
Give each Image Slider its own name on a page that has more than one, so screen reader users can tell them apart.`]}),`
`,(0,S.jsx)(t.p,{children:`Provide at least 2 images and at most 5.
Feature the most essential image first.`}),`
`,(0,S.jsxs)(t.p,{children:[`A full-width Image Slider should run from one edge of the `,(0,S.jsx)(t.a,{href:`/docs/components-containers-page--docs`,children:`Page`}),` container to the other; position it next to a Grid, not in a Cell spanning all columns.
Smaller sliders are fine in a Grid Cell.`]}),`
`,(0,S.jsx)(t.h2,{id:`examples`,children:`Examples`}),`
`,(0,S.jsx)(t.h3,{id:`responsive-images`,children:`Responsive images`}),`
`,(0,S.jsxs)(t.p,{children:[`Provide a set of smaller and larger instances for every image (through `,(0,S.jsx)(t.code,{children:`srcSet`}),`, see `,(0,S.jsx)(t.a,{href:`https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img#srcset`,rel:`nofollow`,children:`MDN`}),`) to let the browser select the optimal source file.
A mobile device can often download a smaller file, saving the user’s bandwidth and time.
Don’t forget to still include the required `,(0,S.jsx)(t.code,{children:`src`}),` attribute.`]}),`
`,(0,S.jsx)(n,{of:m}),`
`,(0,S.jsx)(t.h3,{id:`with-captions`,children:`With captions`}),`
`,(0,S.jsx)(t.p,{children:`Add a caption to any image to display a description below it, e.g. for context or attribution.
Keep captions short – they take up vertical space, especially on mobile.
Consistent caption lengths across images help avoid large layout shifts when sliding.`}),`
`,(0,S.jsx)(n,{of:h}),`
`,(0,S.jsx)(t.h2,{id:`design`,children:`Design`}),`
`,(0,S.jsx)(t.p,{children:`The first or selected image shows at its maximum size.
Every image displays a thumbnail at about 20% of its width.
Users can use buttons, thumbnails, or swiping to navigate between the images.
The buttons are not displayed on a narrow touch device.
The images do not slide automatically.`}),`
`,(0,S.jsxs)(t.p,{children:[`In a right-to-left writing direction the images and the previous and next buttons follow the reading order, so the previous image sits to the right and the next to the left.
See the `,(0,S.jsx)(t.a,{href:`/docs/docs-guidelines-localisation--docs`,children:`localisation guide`}),` for the design system’s writing-direction support.`]}),`
`,(0,S.jsx)(t.p,{children:`The thumbnail strip always divides its width into five, whether there are two images or five.
Thumbnails then keep the same size across every Image Slider on a site instead of stretching to fill the row.`}),`
`,(0,S.jsx)(t.p,{children:`A thumbnail that is not in view is drawn at 40% opacity, and the one in view at full strength.
Fading the rest is what marks the current image without adding a border or a marker that would crop into the picture.`}),`
`,(0,S.jsx)(t.p,{children:`The previous and next buttons are hidden on a narrow screen with a coarse pointer.
Swiping is already the natural gesture there, and the buttons would cover a sizeable part of a small image.`}),`
`,(0,S.jsx)(t.p,{children:`Sliding is animated only for users who have not asked for reduced motion.
Everyone else is moved to the next image directly, with no travel across the screen.`}),`
`,(0,S.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,S.jsx)(t.p,{children:`The images are in a live region that politely announces when the current image changes.
A screen reader user hears an update after using the previous or next button, a thumbnail or swiping.`}),`
`,(0,S.jsx)(t.p,{children:`Only the current image is exposed to assistive technology.
The other images are hidden so a screen reader does not read all images at once.`}),`
`,(0,S.jsx)(t.p,{children:`The thumbnails use the tab pattern.
Each thumbnail controls its matching slide and the slide is labelled by its thumbnail.
The current slide can receive focus, which helps keyboard users know which slide they are on.
Its focus outline is drawn inside the slide, so the edges of the slider do not cut it off.`}),`
`,(0,S.jsxs)(t.p,{children:[`Each thumbnail uses the image’s alt text as its accessible name.
The value of the `,(0,S.jsx)(t.code,{children:`imageLabel`}),` prop is placed before the alt text, for example: ‘Afbeelding: Het stadhuis van Amsterdam’.
The tab list provides the position and total number of thumbnails automatically, so this information does not need to be repeated in the name.`]}),`
`,(0,S.jsx)(t.p,{children:`Use ArrowLeft and ArrowRight to move between thumbnails.
Only the selected thumbnail can be reached with Tab, so the whole thumbnail strip can be passed in one step.`}),`
`,(0,S.jsx)(t.p,{children:`The focus outline of a thumbnail is never dimmed.
Only the thumbnail image becomes less visible when it is not selected.`}),`
`,(0,S.jsx)(t.h2,{id:`see-also`,children:`See also`}),`
`,(0,S.jsxs)(t.ul,{children:[`
`,(0,S.jsxs)(t.li,{children:[(0,S.jsx)(t.a,{href:`/docs/components-media-image--docs`,children:`Image`}),` – guidelines for individual images.`]}),`
`]}),`
`,(0,S.jsx)(t.h2,{id:`design-tokens`,children:`Design tokens`}),`
`,(0,S.jsx)(f,{tokens:v})]})}function x(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,S.jsx)(t,{...e,children:(0,S.jsx)(b,{...e})}):b(e)}var S;function C(){return(C=e((()=>{S=t(),u(),o(),d(),y(),p()})))()}C();export{x as default};