import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{N as n}from"./iframe-NmEtVbvk.js";import{C as r,Q as i,V as a,p as o,rt as s}from"./index.esm-BgxKPcGd.js";import{n as c,t as l}from"./ProgressBar-BNQ8EeCd.js";import{a as u,f as d}from"./argTypes-wd7-Lkhj.js";var f=t({ContrastColour:()=>g,Default:()=>h,InATable:()=>v,InverseColour:()=>_,__namedExportsOrder:()=>y,default:()=>m}),p,m,h,g,_,v,y;function b(){return(b=e((()=>{s(),c(),d(),p=n(),m={title:`Components/Feedback/Progress Bar`,component:l,args:{max:30,value:12},argTypes:{color:u},render:e=>{let t=e.color?`report-count-label-${e.color}`:`report-count-label`;return(0,p.jsxs)(o,{gap:`x-small`,children:[(0,p.jsx)(a,{color:e.color===`inverse`?`inverse`:void 0,id:t,children:`${e.value} van de ${e.max} meldingen afgehandeld`}),(0,p.jsx)(l,{...e,"aria-labelledby":t})]})}},h={},g={args:{color:`contrast`}},_={args:{color:`inverse`}},v={argTypes:{accessibleName:{control:!1},max:{control:!1},value:{control:!1}},render:({color:e})=>(0,p.jsxs)(i,{children:[(0,p.jsx)(i.Caption,{children:(0,p.jsx)(r,{level:3,children:`Meldingen deze week`})}),(0,p.jsx)(i.Header,{children:(0,p.jsxs)(i.Row,{children:[(0,p.jsx)(i.HeaderCell,{children:`Stadsdeel`}),(0,p.jsx)(i.HeaderCell,{align:`end`,children:`Afgehandeld`}),(0,p.jsx)(i.HeaderCell,{children:`Voortgang`})]})}),(0,p.jsxs)(i.Body,{children:[(0,p.jsxs)(i.Row,{children:[(0,p.jsx)(i.HeaderCell,{scope:`row`,children:`Centrum`}),(0,p.jsx)(i.Cell,{align:`end`,children:`12 van 30`}),(0,p.jsx)(i.Cell,{alignVertical:`center`,children:(0,p.jsx)(l,{accessibleName:`12 van de 30 meldingen afgehandeld`,color:e,max:30,value:12})})]}),(0,p.jsxs)(i.Row,{children:[(0,p.jsx)(i.HeaderCell,{scope:`row`,children:`Noord`}),(0,p.jsx)(i.Cell,{align:`end`,children:`41 van 48`}),(0,p.jsx)(i.Cell,{alignVertical:`center`,children:(0,p.jsx)(l,{accessibleName:`41 van de 48 meldingen afgehandeld`,color:e,max:48,value:41})})]}),(0,p.jsxs)(i.Row,{children:[(0,p.jsx)(i.HeaderCell,{scope:`row`,children:`Zuidoost`}),(0,p.jsx)(i.Cell,{align:`end`,children:`17 van 17`}),(0,p.jsx)(i.Cell,{alignVertical:`center`,children:(0,p.jsx)(l,{accessibleName:`17 van de 17 meldingen afgehandeld`,color:e,max:17,value:17})})]})]})]})},y=[`Default`,`ContrastColour`,`InverseColour`,`InATable`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    color: 'contrast'
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    color: 'inverse'
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  argTypes: {
    accessibleName: {
      control: false
    },
    max: {
      control: false
    },
    value: {
      control: false
    }
  },
  render: ({
    color
  }) => <Table>
      <Table.Caption>
        <Heading level={3}>Meldingen deze week</Heading>
      </Table.Caption>
      <Table.Header>
        <Table.Row>
          <Table.HeaderCell>Stadsdeel</Table.HeaderCell>
          <Table.HeaderCell align="end">Afgehandeld</Table.HeaderCell>
          <Table.HeaderCell>Voortgang</Table.HeaderCell>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        <Table.Row>
          <Table.HeaderCell scope="row">Centrum</Table.HeaderCell>
          <Table.Cell align="end">12 van 30</Table.Cell>
          <Table.Cell alignVertical="center">
            <ProgressBar accessibleName="12 van de 30 meldingen afgehandeld" color={color} max={30} value={12} />
          </Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.HeaderCell scope="row">Noord</Table.HeaderCell>
          <Table.Cell align="end">41 van 48</Table.Cell>
          <Table.Cell alignVertical="center">
            <ProgressBar accessibleName="41 van de 48 meldingen afgehandeld" color={color} max={48} value={41} />
          </Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.HeaderCell scope="row">Zuidoost</Table.HeaderCell>
          <Table.Cell align="end">17 van 17</Table.Cell>
          <Table.Cell alignVertical="center">
            <ProgressBar accessibleName="17 van de 17 meldingen afgehandeld" color={color} max={17} value={17} />
          </Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table>
}`,...v.parameters?.docs?.source}}}})))()}export{b as a,f as i,v as n,m as o,_ as r,g as t};