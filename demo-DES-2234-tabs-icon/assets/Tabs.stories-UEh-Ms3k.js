import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{N as n}from"./iframe-B9MKMUc4.js";import{I as r,M as i,Z as a,f as o,v as s}from"./index.esm-DVBCrzvc.js";import{V as c,rt as l}from"./index.esm-UYZhWni2.js";import{n as u,t as d}from"./Tabs-7OCogOE0.js";import{n as f,t as p}from"./decorators-BxeD7hnt.js";var m=t({Default:()=>_,WithIcons:()=>y,__namedExportsOrder:()=>b,default:()=>g}),h,g,_,v,y,b;function x(){return(x=e((()=>{l(),a(),u(),p(),h=n(),g={title:`Components/Containers/Tabs`,component:d,argTypes:{onTabChange:{action:`changed`}},subcomponents:{"Tabs.Button":d.Button,"Tabs.Panel":d.Panel}},_={args:{children:[(0,h.jsxs)(d.List,{children:[(0,h.jsx)(d.Button,{"aria-controls":`west`,children:`West`}),(0,h.jsx)(d.Button,{"aria-controls":`centrum`,children:`Centrum`}),(0,h.jsx)(d.Button,{"aria-controls":`oost`,children:`Oost`})]},`list`),(0,h.jsx)(d.Panel,{id:`west`,children:(0,h.jsxs)(c,{children:[`Bos en Lommerplein 250`,(0,h.jsx)(`br`,{}),`1055 EK Amsterdam`]})},`west`),(0,h.jsx)(d.Panel,{id:`centrum`,children:(0,h.jsxs)(c,{children:[`Amstel 1`,(0,h.jsx)(`br`,{}),`1011 PN Amsterdam`]})},`centrum`),(0,h.jsx)(d.Panel,{id:`oost`,children:(0,h.jsxs)(c,{children:[`Oranje-Vrijstaatplein 2`,(0,h.jsx)(`br`,{}),`1093 NG Amsterdam`]})},`oost`)]},decorators:[f(`24rem`)]},v=[{icon:r,id:`gegevens`,label:`Gegevens`},{icon:s,id:`aanslagen`,label:`Aanslagen`},{icon:o,id:`documenten`,label:`Documenten`},{icon:i,id:`acties`,label:`Acties`}],y={parameters:{docs:{source:{code:`<Tabs>
  <Tabs.List>
    <Tabs.Button aria-controls="gegevens" icon={PersonIcon}>Gegevens</Tabs.Button>
    <Tabs.Button aria-controls="aanslagen" icon={EuroIcon}>Aanslagen</Tabs.Button>
    <Tabs.Button aria-controls="documenten" icon={DocumentIcon}>Documenten</Tabs.Button>
    <Tabs.Button aria-controls="acties" icon={MegaphoneIcon}>Acties</Tabs.Button>
  </Tabs.List>
  <Tabs.Panel id="gegevens">...</Tabs.Panel>
  <Tabs.Panel id="aanslagen">...</Tabs.Panel>
  <Tabs.Panel id="documenten">...</Tabs.Panel>
  <Tabs.Panel id="acties">...</Tabs.Panel>
</Tabs>`,language:`tsx`}}},render:e=>(0,h.jsxs)(d,{...e,children:[(0,h.jsx)(d.List,{children:v.map(({icon:e,id:t,label:n})=>(0,h.jsx)(d.Button,{"aria-controls":t,icon:e,children:n},t))}),v.map(({id:e,label:t})=>(0,h.jsx)(d.Panel,{id:e,children:(0,h.jsx)(c,{children:t})},e))]})},b=[`Default`,`WithIcons`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    children: [<Tabs.List key="list">
        <Tabs.Button aria-controls="west">West</Tabs.Button>
        <Tabs.Button aria-controls="centrum">Centrum</Tabs.Button>
        <Tabs.Button aria-controls="oost">Oost</Tabs.Button>
      </Tabs.List>, <Tabs.Panel id="west" key="west">
        <Paragraph>
          Bos en Lommerplein 250
          <br />
          1055 EK Amsterdam
        </Paragraph>
      </Tabs.Panel>, <Tabs.Panel id="centrum" key="centrum">
        <Paragraph>
          Amstel 1
          <br />
          1011 PN Amsterdam
        </Paragraph>
      </Tabs.Panel>, <Tabs.Panel id="oost" key="oost">
        <Paragraph>
          Oranje-Vrijstaatplein 2<br />
          1093 NG Amsterdam
        </Paragraph>
      </Tabs.Panel>]
  },
  decorators: [maximiseInlineSize('24rem')]
}`,..._.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        code: \`<Tabs>
  <Tabs.List>
    <Tabs.Button aria-controls="gegevens" icon={PersonIcon}>Gegevens</Tabs.Button>
    <Tabs.Button aria-controls="aanslagen" icon={EuroIcon}>Aanslagen</Tabs.Button>
    <Tabs.Button aria-controls="documenten" icon={DocumentIcon}>Documenten</Tabs.Button>
    <Tabs.Button aria-controls="acties" icon={MegaphoneIcon}>Acties</Tabs.Button>
  </Tabs.List>
  <Tabs.Panel id="gegevens">...</Tabs.Panel>
  <Tabs.Panel id="aanslagen">...</Tabs.Panel>
  <Tabs.Panel id="documenten">...</Tabs.Panel>
  <Tabs.Panel id="acties">...</Tabs.Panel>
</Tabs>\`,
        language: 'tsx'
      }
    }
  },
  render: args => <Tabs {...args}>
      <Tabs.List>
        {tabsWithIcons.map(({
        icon,
        id,
        label
      }) => <Tabs.Button aria-controls={id} icon={icon} key={id}>
            {label}
          </Tabs.Button>)}
      </Tabs.List>
      {tabsWithIcons.map(({
      id,
      label
    }) => <Tabs.Panel id={id} key={id}>
          <Paragraph>{label}</Paragraph>
        </Tabs.Panel>)}
    </Tabs>
}`,...y.parameters?.docs?.source}}}})))()}export{g as i,y as n,x as r,m as t};