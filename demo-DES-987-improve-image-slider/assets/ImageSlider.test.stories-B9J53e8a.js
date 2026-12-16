import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t}from"./iframe-CYm6YlJ_.js";import{n,t as r}from"./renderComponentVariants-wM42dwS9.js";import{n as i,t as a}from"./ImageSlider-DpLfy2Bn.js";import{a as o,i as s}from"./ImageSlider.stories-Dk-c-rQ8.js";async function c(e,t){await d(()=>{e.forEach((e,n)=>{n===t?u(e).not.toHaveAttribute(`aria-hidden`):u(e).toHaveAttribute(`aria-hidden`,`true`)})})}var l,u,d,f,p,m,h;function g(){return(g=e((()=>{i(),r(),s(),l=t(),{expect:u,waitFor:d,within:f}=__STORYBOOK_MODULE_TEST__,p={...o,title:`Components/Media/Image Slider`},m={args:{images:[{alt:`Bridge`,src:`https://picsum.photos/id/122/1280/720`},{alt:`Bunker`,src:`https://picsum.photos/id/101/1280/720`},{alt:`Chairs`,src:`https://picsum.photos/id/153/1280/720`},{alt:`Droplet`,src:`https://picsum.photos/id/159/1280/720`},{alt:`Dew`,src:`https://picsum.photos/id/123/1280/720`}]},play:async({args:e,canvas:t,userEvent:n})=>{let r=f(t.getByTestId(`interaction-test`)).getAllByRole(`tabpanel`,{hidden:!0});await u(r).toHaveLength(e.images.length);let[i,a]=t.queryAllByRole(`button`);if(!a||!i)return;for(let e=0;e<r.length;e++)e>0&&await n.click(a),await c(r,e);for(let e=r.length-1;e>0;e--)await n.click(i),await c(r,e-1);let o=t.getAllByRole(`tab`,{name:`Afbeelding: Chairs`})[0];await n.click(o),await c(r,2)},render:(e,t)=>(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(a,{...e,"data-testid":`interaction-test`}),n(a,{args:e},t)]}),tags:[`!dev`,`!autodocs`,`!manifest`]},h=[`Test`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    images: [{
      alt: 'Bridge',
      src: 'https://picsum.photos/id/122/1280/720'
    }, {
      alt: 'Bunker',
      src: 'https://picsum.photos/id/101/1280/720'
    }, {
      alt: 'Chairs',
      src: 'https://picsum.photos/id/153/1280/720'
    }, {
      alt: 'Droplet',
      src: 'https://picsum.photos/id/159/1280/720'
    }, {
      alt: 'Dew',
      src: 'https://picsum.photos/id/123/1280/720'
    }]
  },
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    const slides = within(canvas.getByTestId('interaction-test')).getAllByRole('tabpanel', {
      hidden: true
    });
    await expect(slides).toHaveLength(args.images.length);
    const [previousButton, nextButton] = canvas.queryAllByRole('button');
    if (!nextButton || !previousButton) {
      return;
    }

    // Click on next button to end of slides and test if aria-hidden is set correctly
    for (let i = 0; i < slides.length; i++) {
      if (i > 0) {
        await userEvent.click(nextButton);
      }
      await expectOnlySlideVisible(slides, i);
    }

    // Click on previous button back to start of slides and test if aria-hidden is set correctly
    for (let i = slides.length - 1; i > 0; i--) {
      await userEvent.click(previousButton);
      await expectOnlySlideVisible(slides, i - 1);
    }

    // Click on third thumbnail button and show that slide
    const thirdThumbnailButton = canvas.getAllByRole('tab', {
      name: 'Afbeelding: Chairs'
    })[0];
    await userEvent.click(thirdThumbnailButton);
    await expectOnlySlideVisible(slides, 2);
  },
  render: (args, context) => <>
      <ImageSlider {...args} data-testid="interaction-test" />
      {renderComponentVariants(ImageSlider, {
      args
    }, context)}
    </>,
  tags: ['!dev', '!autodocs', '!manifest']
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as Test,h as __namedExportsOrder,p as default};