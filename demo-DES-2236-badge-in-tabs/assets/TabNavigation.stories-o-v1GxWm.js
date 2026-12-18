import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{$ as n,N as r}from"./iframe-SVung89l.js";import{I as i,M as a,Z as o,f as s,v as c}from"./index.esm-v6CAU5hS.js";import{n as l,t as u}from"./TabNavigation-BsEX6npt.js";var d=t({Default:()=>_,Vertical:()=>v,WithBadges:()=>x,WithIcons:()=>b,WithManyLinks:()=>C,__namedExportsOrder:()=>w,default:()=>h}),f,p,m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{o(),l(),f=n(),p=r(),m=(e,t)=>{let[n,r]=(0,f.useState)(t??e[0]);return{current:n,handleClick:(e,t)=>{e.preventDefault(),r(t)}}},h={title:`Components/Navigation/Tab Navigation`,component:u,argTypes:{orientation:{control:{labels:{undefined:`horizontal (default)`},type:`inline-radio`},options:[void 0,`vertical`]}},subcomponents:{"TabNavigation.Link":u.Link}},g=[`Gegevens`,`Aanslagen`,`Documenten`,`Acties`],_={parameters:{docs:{source:{code:`<TabNavigation>
  <TabNavigation.List>
    <TabNavigation.Link aria-current="page" href="/gegevens">Gegevens</TabNavigation.Link>
    <TabNavigation.Link href="/aanslagen">Aanslagen</TabNavigation.Link>
    <TabNavigation.Link href="/documenten">Documenten</TabNavigation.Link>
    <TabNavigation.Link href="/acties">Acties</TabNavigation.Link>
  </TabNavigation.List>
</TabNavigation>`,language:`tsx`}}},render:e=>{let{current:t,handleClick:n}=m(g);return(0,p.jsx)(u,{...e,children:(0,p.jsx)(u.List,{children:g.map(e=>(0,p.jsx)(u.Link,{"aria-current":t===e?`page`:void 0,href:`#${e.toLowerCase()}`,onClick:t=>n(t,e),children:e},e))})})}},v={args:{orientation:`vertical`},parameters:{docs:{source:{code:`<TabNavigation orientation="vertical">
  <TabNavigation.List>
    <TabNavigation.Link aria-current="page" href="/gegevens">Gegevens</TabNavigation.Link>
    <TabNavigation.Link href="/aanslagen">Aanslagen</TabNavigation.Link>
    <TabNavigation.Link href="/documenten">Documenten</TabNavigation.Link>
    <TabNavigation.Link href="/acties">Acties</TabNavigation.Link>
  </TabNavigation.List>
</TabNavigation>`,language:`tsx`}}},render:e=>{let{current:t,handleClick:n}=m(g);return(0,p.jsx)(u,{...e,children:(0,p.jsx)(u.List,{children:g.map(e=>(0,p.jsx)(u.Link,{"aria-current":t===e?`page`:void 0,href:`#${e.toLowerCase()}`,onClick:t=>n(t,e),children:e},e))})})}},y=[{icon:i,label:`Gegevens`},{icon:c,label:`Aanslagen`},{icon:s,label:`Documenten`},{icon:a,label:`Acties`}],b={parameters:{docs:{source:{code:`<TabNavigation>
  <TabNavigation.List>
    <TabNavigation.Link aria-current="page" href="/gegevens" icon={PersonIcon}>Gegevens</TabNavigation.Link>
    <TabNavigation.Link href="/aanslagen" icon={EuroIcon}>Aanslagen</TabNavigation.Link>
    <TabNavigation.Link href="/documenten" icon={DocumentIcon}>Documenten</TabNavigation.Link>
    <TabNavigation.Link href="/acties" icon={MegaphoneIcon}>Acties</TabNavigation.Link>
  </TabNavigation.List>
</TabNavigation>`,language:`tsx`}}},render:e=>{let{current:t,handleClick:n}=m(y.map(({label:e})=>e));return(0,p.jsx)(u,{...e,children:(0,p.jsx)(u.List,{children:y.map(({icon:e,label:r})=>(0,p.jsx)(u.Link,{"aria-current":t===r?`page`:void 0,href:`#${r.toLowerCase()}`,icon:e,onClick:e=>n(e,r),children:r},r))})})}},x={render:e=>{let{current:t,handleClick:n}=m(g,`Documenten`);return(0,p.jsx)(u,{...e,children:(0,p.jsx)(u.List,{children:y.map(({icon:e,label:r})=>(0,p.jsx)(u.Link,{"aria-current":t===r?`page`:void 0,badge:r===`Documenten`?{color:`red`,label:3}:void 0,href:`#${r.toLowerCase()}`,icon:e,onClick:e=>n(e,r),children:r},r))})})}},S=[`one`,`two`,`three`,`four`,`five`,`six`,`seven`,`eight`,`nine`,`ten`,`eleven`,`twelve`],C={parameters:{docs:{source:{code:`<TabNavigation>
  <TabNavigation.List>
    <TabNavigation.Link aria-current="page" href="/one">Tab one</TabNavigation.Link>
    <TabNavigation.Link href="/two">Tab two</TabNavigation.Link>
    <TabNavigation.Link href="/three">Tab three</TabNavigation.Link>
    {/* … */}
    <TabNavigation.Link href="/twelve">Tab twelvs</TabNavigation.Link>
  </TabNavigation.List>
</TabNavigation>`,language:`tsx`}}},render:e=>{let{current:t,handleClick:n}=m(S);return(0,p.jsx)(u,{...e,children:(0,p.jsx)(u.List,{children:S.map(e=>(0,p.jsxs)(u.Link,{"aria-current":t===e?`page`:void 0,href:`#${e.toLowerCase()}`,onClick:t=>n(t,e),children:[`Tab `,e]},e))})})}},w=[`Default`,`Vertical`,`WithIcons`,`WithBadges`,`WithManyLinks`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        code: \`<TabNavigation>
  <TabNavigation.List>
    <TabNavigation.Link aria-current="page" href="/gegevens">Gegevens</TabNavigation.Link>
    <TabNavigation.Link href="/aanslagen">Aanslagen</TabNavigation.Link>
    <TabNavigation.Link href="/documenten">Documenten</TabNavigation.Link>
    <TabNavigation.Link href="/acties">Acties</TabNavigation.Link>
  </TabNavigation.List>
</TabNavigation>\`,
        language: 'tsx'
      }
    }
  },
  render: args => {
    const {
      current,
      handleClick
    } = useTabNavigation(labels);
    return <TabNavigation {...args}>
        <TabNavigation.List>
          {labels.map(label => <TabNavigation.Link aria-current={current === label ? 'page' : undefined} href={\`#\${label.toLowerCase()}\`} key={label} onClick={e => handleClick(e, label)}>
              {label}
            </TabNavigation.Link>)}
        </TabNavigation.List>
      </TabNavigation>;
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: 'vertical'
  },
  parameters: {
    docs: {
      source: {
        code: \`<TabNavigation orientation="vertical">
  <TabNavigation.List>
    <TabNavigation.Link aria-current="page" href="/gegevens">Gegevens</TabNavigation.Link>
    <TabNavigation.Link href="/aanslagen">Aanslagen</TabNavigation.Link>
    <TabNavigation.Link href="/documenten">Documenten</TabNavigation.Link>
    <TabNavigation.Link href="/acties">Acties</TabNavigation.Link>
  </TabNavigation.List>
</TabNavigation>\`,
        language: 'tsx'
      }
    }
  },
  render: args => {
    const {
      current,
      handleClick
    } = useTabNavigation(labels);
    return <TabNavigation {...args}>
        <TabNavigation.List>
          {labels.map(label => <TabNavigation.Link aria-current={current === label ? 'page' : undefined} href={\`#\${label.toLowerCase()}\`} key={label} onClick={e => handleClick(e, label)}>
              {label}
            </TabNavigation.Link>)}
        </TabNavigation.List>
      </TabNavigation>;
  }
}`,...v.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        code: \`<TabNavigation>
  <TabNavigation.List>
    <TabNavigation.Link aria-current="page" href="/gegevens" icon={PersonIcon}>Gegevens</TabNavigation.Link>
    <TabNavigation.Link href="/aanslagen" icon={EuroIcon}>Aanslagen</TabNavigation.Link>
    <TabNavigation.Link href="/documenten" icon={DocumentIcon}>Documenten</TabNavigation.Link>
    <TabNavigation.Link href="/acties" icon={MegaphoneIcon}>Acties</TabNavigation.Link>
  </TabNavigation.List>
</TabNavigation>\`,
        language: 'tsx'
      }
    }
  },
  render: args => {
    const {
      current,
      handleClick
    } = useTabNavigation(labelsWithIcons.map(({
      label
    }) => label));
    return <TabNavigation {...args}>
        <TabNavigation.List>
          {labelsWithIcons.map(({
          icon,
          label
        }) => <TabNavigation.Link aria-current={current === label ? 'page' : undefined} href={\`#\${label.toLowerCase()}\`} icon={icon} key={label} onClick={e => handleClick(e, label)}>
              {label}
            </TabNavigation.Link>)}
        </TabNavigation.List>
      </TabNavigation>;
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: args => {
    const {
      current,
      handleClick
    } = useTabNavigation(labels, 'Documenten');
    return <TabNavigation {...args}>
        <TabNavigation.List>
          {labelsWithIcons.map(({
          icon,
          label
        }) => <TabNavigation.Link aria-current={current === label ? 'page' : undefined} badge={label === 'Documenten' ? {
          color: 'red',
          label: 3
        } : undefined} href={\`#\${label.toLowerCase()}\`} icon={icon} key={label} onClick={e => handleClick(e, label)}>
              {label}
            </TabNavigation.Link>)}
        </TabNavigation.List>
      </TabNavigation>;
  }
}`,...x.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        code: \`<TabNavigation>
  <TabNavigation.List>
    <TabNavigation.Link aria-current="page" href="/one">Tab one</TabNavigation.Link>
    <TabNavigation.Link href="/two">Tab two</TabNavigation.Link>
    <TabNavigation.Link href="/three">Tab three</TabNavigation.Link>
    {/* … */}
    <TabNavigation.Link href="/twelve">Tab twelvs</TabNavigation.Link>
  </TabNavigation.List>
</TabNavigation>\`,
        language: 'tsx'
      }
    }
  },
  render: args => {
    const {
      current,
      handleClick
    } = useTabNavigation(twelve);
    return <TabNavigation {...args}>
        <TabNavigation.List>
          {twelve.map(name => <TabNavigation.Link aria-current={current === name ? 'page' : undefined} href={\`#\${name.toLowerCase()}\`} key={name} onClick={e => handleClick(e, name)}>
              Tab {name}
            </TabNavigation.Link>)}
        </TabNavigation.List>
      </TabNavigation>;
  }
}`,...C.parameters?.docs?.source}}}})))()}export{C as a,b as i,v as n,T as o,x as r,h as s,d as t};