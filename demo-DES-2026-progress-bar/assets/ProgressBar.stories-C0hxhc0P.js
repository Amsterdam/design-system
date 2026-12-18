import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{$ as n,N as r,n as i,r as a}from"./iframe-Dy6A6C26.js";import{C as o,Q as s,V as c,p as l,rt as u}from"./index.esm-BbvavM0X.js";var d,f,p;function m(){return(m=e((()=>{a(),d=n(),f=r(),p=(0,d.forwardRef)(({accessibleName:e,"aria-labelledby":t,className:n,hidden:r,max:a,style:o,value:s,...c},l)=>{let u=(0,d.useId)(),p=!!e||!t;return(0,f.jsxs)(`div`,{className:i(`ams-progress-bar`,n),hidden:r,style:o,children:[p&&(0,f.jsx)(`span`,{className:`ams-visually-hidden`,id:u,children:e||`Voortgang`}),(0,f.jsx)(`progress`,{...c,"aria-labelledby":p?u:t,className:`ams-progress-bar__progress`,max:a,ref:l,value:s})]})}),p.displayName=`ProgressBar`;try{p.displayName=`ProgressBar`,p.__docgenInfo={description:`A bar that shows how much of a process with a known total is completed.`,displayName:`ProgressBar`,filePath:`/home/runner/work/design-system/design-system/packages/react/src/ProgressBar/ProgressBar.tsx`,methods:[],props:{accessibleName:{defaultValue:{value:`Voortgang`},declarations:[{fileName:`design-system/packages/react/src/ProgressBar/ProgressBar.tsx`,name:`TypeLiteral`}],description:`The accessible name for the component.
Use this when no visible text describes the progress.`,name:`accessibleName`,required:!1,tags:{default:`Voortgang`},type:{name:`string`}},max:{defaultValue:null,declarations:[{fileName:`design-system/packages/react/src/ProgressBar/ProgressBar.tsx`,name:`TypeLiteral`}],description:`The value that represents 100% progress.`,name:`max`,required:!0,tags:{},type:{name:`number`}},value:{defaultValue:null,declarations:[{fileName:`design-system/packages/react/src/ProgressBar/ProgressBar.tsx`,name:`TypeLiteral`}],description:`The current progress value.`,name:`value`,required:!0,tags:{},type:{name:`number`}}},tags:{see:`{@link https://designsystem.amsterdam/?path=/docs/components-feedback-progress-bar--docs ProgressBar docs at Amsterdam Design System}`}}}catch{}})))()}var h=t({Default:()=>v,InATable:()=>y,__namedExportsOrder:()=>b,default:()=>_}),g,_,v,y,b;function x(){return(x=e((()=>{u(),m(),g=r(),_={title:`Components/Feedback/Progress Bar`,component:p,args:{max:30,value:12},render:e=>(0,g.jsxs)(l,{gap:`x-small`,children:[(0,g.jsx)(c,{id:`report-count-label`,children:`${e.value} van de ${e.max} meldingen afgehandeld`}),(0,g.jsx)(p,{...e,"aria-labelledby":`report-count-label`})]})},v={},y={argTypes:{accessibleName:{control:!1},max:{control:!1},value:{control:!1}},render:e=>(0,g.jsxs)(s,{children:[(0,g.jsx)(s.Caption,{children:(0,g.jsx)(o,{level:3,children:`Meldingen deze week`})}),(0,g.jsx)(s.Header,{children:(0,g.jsxs)(s.Row,{children:[(0,g.jsx)(s.HeaderCell,{children:`Stadsdeel`}),(0,g.jsx)(s.HeaderCell,{align:`end`,children:`Afgehandeld`}),(0,g.jsx)(s.HeaderCell,{children:`Voortgang`})]})}),(0,g.jsxs)(s.Body,{children:[(0,g.jsxs)(s.Row,{children:[(0,g.jsx)(s.HeaderCell,{scope:`row`,children:`Centrum`}),(0,g.jsx)(s.Cell,{align:`end`,children:`12 van 30`}),(0,g.jsx)(s.Cell,{alignVertical:`center`,children:(0,g.jsx)(p,{accessibleName:`12 van de 30 meldingen afgehandeld`,max:30,value:12})})]}),(0,g.jsxs)(s.Row,{children:[(0,g.jsx)(s.HeaderCell,{scope:`row`,children:`Noord`}),(0,g.jsx)(s.Cell,{align:`end`,children:`41 van 48`}),(0,g.jsx)(s.Cell,{alignVertical:`center`,children:(0,g.jsx)(p,{accessibleName:`41 van de 48 meldingen afgehandeld`,max:48,value:41})})]}),(0,g.jsxs)(s.Row,{children:[(0,g.jsx)(s.HeaderCell,{scope:`row`,children:`Zuidoost`}),(0,g.jsx)(s.Cell,{align:`end`,children:`17 van 17`}),(0,g.jsx)(s.Cell,{alignVertical:`center`,children:(0,g.jsx)(p,{accessibleName:`17 van de 17 meldingen afgehandeld`,max:17,value:17})})]})]})]})},b=[`Default`,`InATable`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  render: args => <Table>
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
            <ProgressBar accessibleName="12 van de 30 meldingen afgehandeld" max={30} value={12} />
          </Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.HeaderCell scope="row">Noord</Table.HeaderCell>
          <Table.Cell align="end">41 van 48</Table.Cell>
          <Table.Cell alignVertical="center">
            <ProgressBar accessibleName="41 van de 48 meldingen afgehandeld" max={48} value={41} />
          </Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.HeaderCell scope="row">Zuidoost</Table.HeaderCell>
          <Table.Cell align="end">17 van 17</Table.Cell>
          <Table.Cell alignVertical="center">
            <ProgressBar accessibleName="17 van de 17 meldingen afgehandeld" max={17} value={17} />
          </Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table>
}`,...y.parameters?.docs?.source}}}})))()}export{p as a,_ as i,h as n,m as o,x as r,y as t};