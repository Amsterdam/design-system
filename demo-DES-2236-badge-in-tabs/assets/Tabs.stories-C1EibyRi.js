import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{N as n}from"./iframe-DqcX_7dZ.js";import{I as r,M as i,Z as a,f as o,v as s}from"./index.esm-CrL6wWb8.js";import{V as c,rt as l}from"./index.esm-DdP8onuu.js";import{n as u,t as d}from"./Tabs-D3CKD7ez.js";import{n as f,t as p}from"./decorators-CAkaHHfH.js";var m=t({Default:()=>_,WithBadges:()=>b,WithIcons:()=>y,__namedExportsOrder:()=>x,default:()=>g}),h,g,_,v,y,b,x;function S(){return(S=e((()=>{l(),a(),u(),p(),h=n(),g={title:`Components/Containers/Tabs`,component:d,argTypes:{onTabChange:{action:`changed`}},subcomponents:{"Tabs.Button":d.Button,"Tabs.Panel":d.Panel}},_={args:{children:[(0,h.jsxs)(d.List,{children:[(0,h.jsx)(d.Button,{"aria-controls":`west`,children:`West`}),(0,h.jsx)(d.Button,{"aria-controls":`centrum`,children:`Centrum`}),(0,h.jsx)(d.Button,{"aria-controls":`oost`,children:`Oost`})]},`list`),(0,h.jsx)(d.Panel,{id:`west`,children:(0,h.jsxs)(c,{children:[`Bos en Lommerplein 250`,(0,h.jsx)(`br`,{}),`1055 EK Amsterdam`]})},`west`),(0,h.jsx)(d.Panel,{id:`centrum`,children:(0,h.jsxs)(c,{children:[`Amstel 1`,(0,h.jsx)(`br`,{}),`1011 PN Amsterdam`]})},`centrum`),(0,h.jsx)(d.Panel,{id:`oost`,children:(0,h.jsxs)(c,{children:[`Oranje-Vrijstaatplein 2`,(0,h.jsx)(`br`,{}),`1093 NG Amsterdam`]})},`oost`)]},decorators:[f(`24rem`)]},v=[{icon:r,id:`gegevens`,label:`Gegevens`},{icon:s,id:`aanslagen`,label:`Aanslagen`},{icon:o,id:`documenten`,label:`Documenten`},{icon:i,id:`acties`,label:`Acties`}],y={parameters:{docs:{source:{code:`<Tabs>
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
</Tabs>`,language:`tsx`}}},render:e=>(0,h.jsxs)(d,{...e,children:[(0,h.jsx)(d.List,{children:v.map(({icon:e,id:t,label:n})=>(0,h.jsx)(d.Button,{"aria-controls":t,icon:e,children:n},t))}),v.map(({id:e,label:t})=>(0,h.jsx)(d.Panel,{id:e,children:(0,h.jsx)(c,{children:t})},e))]})},b={render:e=>(0,h.jsxs)(d,{...e,children:[(0,h.jsxs)(d.List,{children:[(0,h.jsx)(d.Button,{"aria-controls":`gegevens`,children:`Gegevens`}),(0,h.jsx)(d.Button,{"aria-controls":`documenten`,badge:{color:`red`,label:3},icon:o,children:`Documenten`}),(0,h.jsx)(d.Button,{"aria-controls":`acties`,badge:{label:`Nieuw`},children:`Acties`})]}),(0,h.jsx)(d.Panel,{id:`gegevens`,children:(0,h.jsx)(c,{children:`Uw gegevens`})}),(0,h.jsx)(d.Panel,{id:`documenten`,children:(0,h.jsx)(c,{children:`Uw documenten`})}),(0,h.jsx)(d.Panel,{id:`acties`,children:(0,h.jsx)(c,{children:`Uw acties`})})]})},x=[`Default`,`WithIcons`,`WithBadges`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: args => <Tabs {...args}>
      <Tabs.List>
        <Tabs.Button aria-controls="gegevens">Gegevens</Tabs.Button>
        <Tabs.Button aria-controls="documenten" badge={{
        color: 'red',
        label: 3
      }} icon={DocumentIcon}>
          Documenten
        </Tabs.Button>
        <Tabs.Button aria-controls="acties" badge={{
        label: 'Nieuw'
      }}>
          Acties
        </Tabs.Button>
      </Tabs.List>
      <Tabs.Panel id="gegevens">
        <Paragraph>Uw gegevens</Paragraph>
      </Tabs.Panel>
      <Tabs.Panel id="documenten">
        <Paragraph>Uw documenten</Paragraph>
      </Tabs.Panel>
      <Tabs.Panel id="acties">
        <Paragraph>Uw acties</Paragraph>
      </Tabs.Panel>
    </Tabs>
}`,...b.parameters?.docs?.source}}}})))()}export{g as a,S as i,b as n,y as r,m as t};