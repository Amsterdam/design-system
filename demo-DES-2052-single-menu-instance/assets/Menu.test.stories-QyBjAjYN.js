import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$ as t,N as n}from"./iframe-HL677HzI.js";import{I as r,R as i,S as a,nt as o,x as s}from"./index.esm-Ds8b2uci.js";import{n as c,t as l}from"./Menu-DBQ6647J.js";import{n as u,t as d}from"./useViewportHasMinWidth-Btbozo7f.js";import{n as f,t as p}from"./PieChartFill-BvCWKkpU.js";import{i as m,r as h}from"./Menu.stories-QHOcO1mJ.js";var g,_,v,y,b,x,S;function C(){return(C=e((()=>{o(),f(),c(),u(),g=t(),h(),_=n(),{expect:v,within:y}=__STORYBOOK_MODULE_TEST__,b={...m,title:`Components/Navigation/Menu`,decorators:[],parameters:{...m.parameters,chromatic:{modes:{narrow:{viewport:320},medium:{viewport:880},wide:{viewport:1440}}},layout:`fullscreen`}},x={play:async({canvas:e,step:t,userEvent:n})=>{await t(`Menu`,async()=>{let r=e.getByRole(`button`,{hidden:!0}),i=window.matchMedia(`(min-width: ${d.wide})`).matches,a=e.getByRole(`navigation`,{hidden:!0,name:i?`Hoofdmenu`:``}),o=y(a).getAllByRole(`link`,{hidden:!0});await t(`connects one external Menu to its button`,async()=>{await v(r).toHaveAttribute(`aria-controls`,a.id),await v(r).toHaveAttribute(`aria-expanded`,`false`),await v(e.getAllByRole(`navigation`,{hidden:!0})).toHaveLength(2),await v(o).toHaveLength(5)}),i?await t(`shows the closed Menu as a sidebar and hides its button in wide windows`,async()=>{await v(r.getClientRects()).toHaveLength(0),await v(a).toBeVisible(),await v(o[0]).toBeVisible(),await v(a.getBoundingClientRect().right).toBeLessThanOrEqual(e.getByRole(`banner`).getBoundingClientRect().left)}):(await t(`opens the Menu with a pointer in narrow and medium windows`,async()=>{await v(r.getClientRects().length).toBeGreaterThan(0),await v(a).not.toBeVisible(),await v(r).toHaveAccessibleName(`Laat navigatiemenu zien`),await n.click(r),await v(r).toHaveAttribute(`aria-expanded`,`true`),await v(r).toHaveAccessibleName(`Verberg navigatiemenu`),await v(a).toBeVisible(),await v(e.getByRole(`navigation`,{hidden:!0,name:`Hoofdmenu`})).toBe(a)}),await t(`keeps the links in the natural tab order`,async()=>{await n.tab(),await v(o[0]).toHaveFocus(),await n.tab({shift:!0}),await v(r).toHaveFocus()}),await t(`closes the Menu with Enter`,async()=>{await n.keyboard(`{Enter}`),await v(r).toHaveAttribute(`aria-expanded`,`false`),await v(r).toHaveAccessibleName(`Laat navigatiemenu zien`),await v(a).not.toBeVisible()}),await t(`reopens the Menu with Space`,async()=>{await n.keyboard(` `),await v(r).toHaveAttribute(`aria-expanded`,`true`),await v(r).toHaveAccessibleName(`Verberg navigatiemenu`),await v(a).toBeVisible()}))})},render:e=>{let[t,n]=(0,g.useState)(!1),o=(0,g.useId)();return(0,_.jsxs)(r,{withMenu:!0,children:[(0,_.jsx)(i,{brandName:`Mijn applicatie`,className:`ams-page__area--header`,menuItems:(0,_.jsx)(i.MenuButton,{"aria-controls":o,"aria-expanded":t,hideOnWideWindow:!0,onClick:()=>n(e=>!e)}),navigationLabel:`Menu`}),(0,_.jsxs)(l,{...e,className:`ams-page__area--menu`,id:o,inWideWindow:!0,open:t,children:[(0,_.jsx)(l.Link,{"aria-current":`page`,href:`#dashboard`,icon:(0,_.jsx)(p,{}),children:`Dashboard`}),(0,_.jsx)(l.Link,{href:`#projecten`,icon:(0,_.jsx)(p,{}),children:`Projecten`}),(0,_.jsx)(l.Link,{href:`#rapportages`,icon:(0,_.jsx)(p,{}),children:`Rapportages`}),(0,_.jsx)(l.Link,{href:`#analyses`,icon:(0,_.jsx)(p,{}),children:`Analyses`}),(0,_.jsx)(l.Link,{className:`hover`,href:`#instellingen`,icon:(0,_.jsx)(p,{}),children:`Instellingen`})]}),(0,_.jsx)(s,{as:`main`,className:`ams-page__area--body`,paddingVertical:`large`,children:(0,_.jsx)(s.Cell,{span:`all`,children:(0,_.jsx)(a,{level:1,children:`Dashboard`})})})]})},tags:[`!dev`,`!autodocs`,`!manifest`]},S=[`Test`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas,
    step,
    userEvent
  }) => {
    await step('Menu', async () => {
      const button = canvas.getByRole('button', {
        hidden: true
      });
      const isWideWindow = window.matchMedia(\`(min-width: \${BREAKPOINTS.wide})\`).matches;
      // CSS-hidden landmarks have no accessible name until they are shown.
      const menu = canvas.getByRole('navigation', {
        hidden: true,
        name: isWideWindow ? 'Hoofdmenu' : ''
      });
      const links = within(menu).getAllByRole('link', {
        hidden: true
      });
      await step('connects one external Menu to its button', async () => {
        await expect(button).toHaveAttribute('aria-controls', menu.id);
        await expect(button).toHaveAttribute('aria-expanded', 'false');
        await expect(canvas.getAllByRole('navigation', {
          hidden: true
        })).toHaveLength(2);
        await expect(links).toHaveLength(5);
      });
      if (isWideWindow) {
        await step('shows the closed Menu as a sidebar and hides its button in wide windows', async () => {
          await expect(button.getClientRects()).toHaveLength(0);
          await expect(menu).toBeVisible();
          await expect(links[0]).toBeVisible();
          await expect(menu.getBoundingClientRect().right).toBeLessThanOrEqual(canvas.getByRole('banner').getBoundingClientRect().left);
        });
        return;
      }
      await step('opens the Menu with a pointer in narrow and medium windows', async () => {
        await expect(button.getClientRects().length).toBeGreaterThan(0);
        await expect(menu).not.toBeVisible();
        await expect(button).toHaveAccessibleName('Laat navigatiemenu zien');
        await userEvent.click(button);
        await expect(button).toHaveAttribute('aria-expanded', 'true');
        await expect(button).toHaveAccessibleName('Verberg navigatiemenu');
        await expect(menu).toBeVisible();
        await expect(canvas.getByRole('navigation', {
          hidden: true,
          name: 'Hoofdmenu'
        })).toBe(menu);
      });
      await step('keeps the links in the natural tab order', async () => {
        await userEvent.tab();
        await expect(links[0]).toHaveFocus();
        await userEvent.tab({
          shift: true
        });
        await expect(button).toHaveFocus();
      });
      await step('closes the Menu with Enter', async () => {
        await userEvent.keyboard('{Enter}');
        await expect(button).toHaveAttribute('aria-expanded', 'false');
        await expect(button).toHaveAccessibleName('Laat navigatiemenu zien');
        await expect(menu).not.toBeVisible();
      });
      await step('reopens the Menu with Space', async () => {
        await userEvent.keyboard(' ');
        await expect(button).toHaveAttribute('aria-expanded', 'true');
        await expect(button).toHaveAccessibleName('Verberg navigatiemenu');
        await expect(menu).toBeVisible();
      });
    });
  },
  render: args => {
    const [open, setOpen] = useState(false);
    const menuId = useId();
    return <Page withMenu>
        <PageHeader brandName="Mijn applicatie" className="ams-page__area--header" menuItems={<PageHeader.MenuButton aria-controls={menuId} aria-expanded={open} hideOnWideWindow onClick={() => setOpen(value => !value)} />} navigationLabel="Menu" />
        <Menu {...args} className="ams-page__area--menu" id={menuId} inWideWindow open={open}>
          <Menu.Link aria-current="page" href="#dashboard" icon={<SvgPieChartFill />}>
            Dashboard
          </Menu.Link>
          <Menu.Link href="#projecten" icon={<SvgPieChartFill />}>
            Projecten
          </Menu.Link>
          <Menu.Link href="#rapportages" icon={<SvgPieChartFill />}>
            Rapportages
          </Menu.Link>
          <Menu.Link href="#analyses" icon={<SvgPieChartFill />}>
            Analyses
          </Menu.Link>
          <Menu.Link className="hover" href="#instellingen" icon={<SvgPieChartFill />}>
            Instellingen
          </Menu.Link>
        </Menu>
        <Grid as="main" className="ams-page__area--body" paddingVertical="large">
          <Grid.Cell span="all">
            <Heading level={1}>Dashboard</Heading>
          </Grid.Cell>
        </Grid>
      </Page>;
  },
  tags: ['!dev', '!autodocs', '!manifest']
}`,...x.parameters?.docs?.source}}}})))()}C();export{x as Test,S as __namedExportsOrder,b as default};