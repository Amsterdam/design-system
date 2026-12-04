import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{$ as n,N as r}from"./iframe-HL677HzI.js";import{B as i,I as a,b as o,m as s,n as c,q as l}from"./index.esm-DMiTB1Bn.js";import{nt as u,x as d}from"./index.esm-Ds8b2uci.js";import{n as f,t as p}from"./Menu-DBQ6647J.js";var m=t({Default:()=>y,__namedExportsOrder:()=>b,default:()=>v}),h,g,_,v,y,b;function x(){return(x=e((()=>{u(),l(),f(),h=n(),g=r(),_=[{href:`#dashboard`,icon:(0,g.jsx)(a,{}),text:`Dashboard`},{href:`#projecten`,icon:(0,g.jsx)(o,{}),text:`Projecten`},{href:`#rapportage`,icon:(0,g.jsx)(s,{}),text:`Rapportages`},{href:`#analyses`,icon:(0,g.jsx)(c,{}),text:`Analyses`},{href:`#instellingen`,icon:(0,g.jsx)(i,{}),text:`Instellingen`}],v={title:`Components/Navigation/Menu`,component:p,args:{inWideWindow:!0,open:!0},decorators:[e=>(0,g.jsx)(d,{children:(0,g.jsx)(d.Cell,{span:`all`,children:(0,g.jsx)(e,{})})})],parameters:{themes:{options:[`Compact`,`Compact Lo-fi`]}},subcomponents:{"Menu.Link":p.Link}},y={render:e=>{let[t,n]=(0,h.useState)(_[0].text);return(0,g.jsx)(p,{...e,children:_.map(({text:e,...r})=>(0,h.createElement)(p.Link,{...r,"aria-current":t===e?`page`:void 0,key:e,onClick:t=>{t.preventDefault(),n(e)}},e))})}},b=[`Default`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [current, setCurrent] = useState(menuItems[0].text);
    return <Menu {...args}>
        {menuItems.map(({
        text,
        ...restProps
      }) => <Menu.Link {...restProps} aria-current={current === text ? 'page' : undefined} key={text} onClick={event => {
        event.preventDefault();
        setCurrent(text);
      }}>
            {text}
          </Menu.Link>)}
      </Menu>;
  }
} satisfies Story`,...y.parameters?.docs?.source}}}})))()}export{v as i,m as n,x as r,y as t};