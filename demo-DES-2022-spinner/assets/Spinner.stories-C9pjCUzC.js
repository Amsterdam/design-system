import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{$ as n,N as r,n as i,r as a}from"./iframe-B-XaGSr0.js";import{n as o,t as s}from"./Paragraph-81QEFja5.js";import{a as c,f as l}from"./argTypes-wd7-Lkhj.js";var u,d,f;function p(){return(p=e((()=>{a(),u=n(),d=r(),f=(0,u.forwardRef)(({className:e,color:t,square:n,...r},a)=>(0,d.jsx)(`span`,{...r,"aria-hidden":!0,className:i(`ams-spinner`,t&&`ams-spinner--${t}`,n&&`ams-spinner--square`,e),ref:a})),f.displayName=`Spinner`;try{f.displayName=`Spinner`,f.__docgenInfo={description:`A spinning circle that is used for a short or unknown amount of time when something on the page is loading.`,displayName:`Spinner`,filePath:`/home/runner/work/design-system/design-system/packages/react/src/Spinner/Spinner.tsx`,methods:[],props:{color:{defaultValue:null,declarations:[{fileName:`design-system/packages/react/src/Spinner/Spinner.tsx`,name:`TypeLiteral`},{fileName:`design-system/node_modules/.pnpm/@types+react@18.3.31/node_modules/@types/react/index.d.ts`,name:`HTMLAttributes`}],description:`Changes the ring colour for visibility on a light or dark background.`,name:`color`,required:!1,tags:{},type:{name:`enum`,raw:`"inverse" | "contrast"`,value:[{value:`"inverse"`},{value:`"contrast"`}]}},square:{defaultValue:null,declarations:[{fileName:`design-system/packages/react/src/Spinner/Spinner.tsx`,name:`TypeLiteral`}],description:`Whether the Spinner container should be made square.`,name:`square`,required:!1,tags:{},type:{name:`boolean`}}},tags:{see:`{@link https://designsystem.amsterdam/?path=/docs/components-feedback-spinner--docs Spinner docs at Amsterdam Design System}`}}}catch{}})))()}var m=t({ContrastColour:()=>y,Default:()=>_,InverseColour:()=>b,Square:()=>v,WithText:()=>x,__namedExportsOrder:()=>S,default:()=>g}),h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{o(),p(),l(),h=r(),g={title:`Components/Feedback/Spinner`,component:f,argTypes:{color:c}},_={},v={args:{square:!0}},y={args:{color:`contrast`}},b={args:{color:`inverse`}},x={args:{square:!0},render:e=>(0,h.jsxs)(s,{color:e.color===`inverse`?`inverse`:void 0,children:[`Uw aanvraag wordt verwerkt `,(0,h.jsx)(f,{...e})]})},S=[`Default`,`Square`,`ContrastColour`,`InverseColour`,`WithText`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    square: true
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    color: 'contrast'
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    color: 'inverse'
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    square: true
  },
  render: args => <Paragraph color={args.color === 'inverse' ? 'inverse' : undefined}>
      Uw aanvraag wordt verwerkt <Spinner {...args} />
    </Paragraph>
}`,...x.parameters?.docs?.source}}}})))()}export{x as a,f as c,v as i,p as l,b as n,C as o,m as r,g as s,y as t};