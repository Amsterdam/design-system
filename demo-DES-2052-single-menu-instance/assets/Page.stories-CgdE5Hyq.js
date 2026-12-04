import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{$ as n,N as r,n as i,r as a}from"./iframe-HL677HzI.js";import{B as o,q as s}from"./index.esm-DMiTB1Bn.js";import{B as c,L as l,M as u,R as d,S as f,nt as p,q as m,x as h}from"./index.esm-Ds8b2uci.js";import{f as g,o as _}from"./argTypes-wd7-Lkhj.js";var v,y,b;function x(){return(x=e((()=>{a(),v=n(),y=r(),b=(0,v.forwardRef)(({children:e,className:t,withMenu:n,...r},a)=>(0,y.jsx)(`div`,{...r,className:i(`ams-page`,n&&`ams-page--with-menu`,t),ref:a,children:e})),b.displayName=`Page`;try{b.displayName=`Page`,b.__docgenInfo={description:`Contains the entire website.`,displayName:`Page`,filePath:`/home/runner/work/design-system/design-system/packages/react/src/Page/Page.tsx`,methods:[],props:{withMenu:{defaultValue:null,declarations:[{fileName:`design-system/packages/react/src/Page/Page.tsx`,name:`TypeLiteral`}],description:"Whether the page contains a Menu component.\nThis requires the following class names on the appropriate children:\n  - `ams-page__area--skip-link`\n  - `ams-page__area--header`\n  - `ams-page__area--menu`\n  - `ams-page__area--body`\n  - `ams-page__area--footer`",name:`withMenu`,required:!1,tags:{},type:{name:`boolean`}}},tags:{see:`{@link https://designsystem.amsterdam/?path=/docs/components-containers-page--docs Page docs at Amsterdam Design System}`}}}catch{}})))()}var S=t({Default:()=>D,WithMenu:()=>O,__namedExportsOrder:()=>k,default:()=>T}),C,w,T,E,D,O,k;function A(){return(A=e((()=>{p(),s(),x(),C=n(),g(),w=r(),T={title:`Components/Containers/Page`,component:b,argTypes:{withMenu:_(`This prop updates automatically to prevent an invalid appearance: a Menu can only be used in Compact Mode.`)},parameters:{layout:`fullscreen`}},E=()=>(0,w.jsx)(h,{paddingVertical:`x-large`,children:(0,w.jsx)(h.Cell,{span:`all`,children:(0,w.jsx)(f,{level:1,children:`Page Body`})})}),D={args:{children:[(0,w.jsx)(d,{brandName:`Page Header`,noMenuButtonOnWideWindow:!0},`header`),(0,w.jsx)(`main`,{id:`inhoud`,children:(0,w.jsx)(E,{})},`main`),(0,w.jsxs)(l,{children:[(0,w.jsx)(l.Spotlight,{children:(0,w.jsx)(h,{paddingVertical:`x-large`,children:(0,w.jsx)(h.Cell,{appearance:`transparent`,span:`all`,children:(0,w.jsx)(c,{color:`inverse`,children:`Page Footer`})})})}),(0,w.jsx)(l.Menu,{children:(0,w.jsx)(l.MenuLink,{href:`/`,children:`Page Footer Menu`})})]},`footer`)]}},O={args:{children:(0,w.jsx)(E,{}),withMenu:!0},parameters:{themes:{options:[`Compact`,`Compact Lo-fi`]}},render:({children:e,...t})=>{let[n,r]=(0,C.useState)(!1),i=(0,C.useId)();return(0,w.jsxs)(b,{...t,children:[(0,w.jsx)(m,{className:`ams-page__area--skip-link`,href:`#inhoud`,children:`Direct naar inhoud`}),(0,w.jsx)(d,{brandName:`Page Header`,className:`ams-page__area--header`,menuItems:(0,w.jsx)(d.MenuButton,{"aria-controls":i,"aria-expanded":n,hideOnWideWindow:!0,onClick:()=>r(e=>!e)}),navigationLabel:`Menu`}),(0,w.jsx)(u,{className:`ams-page__area--menu`,id:i,inWideWindow:!0,open:n,children:(0,w.jsx)(u.Link,{href:`#`,icon:(0,w.jsx)(o,{}),children:`Instellingen`})}),(0,w.jsx)(`main`,{className:`ams-page__area--body`,id:`inhoud`,children:e}),(0,w.jsx)(l,{className:`ams-page__area--footer`,children:(0,w.jsx)(l.Menu,{children:(0,w.jsx)(l.MenuLink,{href:`/`,children:`Page Footer Menu`})})})]})}},k=[`Default`,`WithMenu`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    children: [<PageHeader brandName="Page Header" key="header" noMenuButtonOnWideWindow />, <main id="inhoud" key="main">
        <PageBody />
      </main>, <PageFooter key="footer">
        <PageFooter.Spotlight>
          <Grid paddingVertical="x-large">
            <Grid.Cell appearance="transparent" span="all">
              <Paragraph color="inverse">Page Footer</Paragraph>
            </Grid.Cell>
          </Grid>
        </PageFooter.Spotlight>
        <PageFooter.Menu>
          <PageFooter.MenuLink href="/">Page Footer Menu</PageFooter.MenuLink>
        </PageFooter.Menu>
      </PageFooter>]
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    children: <PageBody />,
    withMenu: true
  },
  parameters: {
    // A Menu should only be used in Compact Mode. These options limit the theme toolbar to Compact Mode
    // and its Lo-fi variant.
    themes: {
      options: ['Compact', 'Compact Lo-fi']
    }
  },
  render: ({
    children,
    ...args
  }) => {
    const [menuOpen, setMenuOpen] = useState(false);
    const menuId = useId();
    return <Page {...args}>
        <SkipLink className="ams-page__area--skip-link" href="#inhoud">
          Direct naar inhoud
        </SkipLink>
        <PageHeader brandName="Page Header" className="ams-page__area--header" menuItems={<PageHeader.MenuButton aria-controls={menuId} aria-expanded={menuOpen} hideOnWideWindow onClick={() => setMenuOpen(open => !open)} />} navigationLabel="Menu" />
        <Menu className="ams-page__area--menu" id={menuId} inWideWindow open={menuOpen}>
          <Menu.Link href="#" icon={<SettingsFillIcon />}>
            Instellingen
          </Menu.Link>
        </Menu>
        <main className="ams-page__area--body" id="inhoud">
          {children}
        </main>
        <PageFooter className="ams-page__area--footer">
          <PageFooter.Menu>
            <PageFooter.MenuLink href="/">Page Footer Menu</PageFooter.MenuLink>
          </PageFooter.Menu>
        </PageFooter>
      </Page>;
  }
}`,...O.parameters?.docs?.source}}}})))()}export{x as a,b as i,A as n,T as r,S as t};