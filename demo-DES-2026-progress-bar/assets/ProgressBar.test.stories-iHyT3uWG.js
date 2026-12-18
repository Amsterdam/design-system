import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t}from"./iframe-BDXfjQ4m.js";import{a as n,i as r,o as i,r as a}from"./ProgressBar.stories-0PTFscwK.js";var o,s,c,l;function u(){return(u=e((()=>{i(),a(),o=t(),s={...r,title:`Components/Feedback/Progress Bar`},c={render:e=>(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(`p`,{id:`empty`,children:`Empty`}),(0,o.jsx)(n,{...e,"aria-labelledby":`empty`,value:0}),(0,o.jsx)(`p`,{id:`partial`,children:`Partial`}),(0,o.jsx)(n,{...e,"aria-labelledby":`partial`}),(0,o.jsx)(`p`,{id:`complete`,children:`Complete`}),(0,o.jsx)(n,{...e,"aria-labelledby":`complete`,value:e.max})]}),tags:[`!dev`,`!autodocs`,`!manifest`]},l=[`Test`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  /*
   * Three values by hand rather than a generated matrix. A Progress Bar has no enum or boolean prop to vary,
   * and its states are its values: an empty bar shows only the track, and a complete one only the fill.
   */
  render: args => <>
      <p id="empty">Empty</p>
      <ProgressBar {...args} aria-labelledby="empty" value={0} />
      <p id="partial">Partial</p>
      <ProgressBar {...args} aria-labelledby="partial" />
      <p id="complete">Complete</p>
      <ProgressBar {...args} aria-labelledby="complete" value={args.max} />
    </>,
  tags: ['!dev', '!autodocs', '!manifest']
}`,...c.parameters?.docs?.source}}}})))()}u();export{c as Test,l as __namedExportsOrder,s as default};