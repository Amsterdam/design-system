import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t}from"./iframe-bYgmqnR_.js";import{B as n,J as r,nt as i,p as a,x as o}from"./index.esm-Dlq6QsRH.js";import{n as s,t as c}from"./ProgressBar-yRmGiOA_.js";var l,u,d,f,p,m;function h(){return(h=e((()=>{i(),s(),l=t(),u={title:`Components/Feedback/Progress Bar`,component:c,args:{max:30,value:12},tags:[`!autodocs`,`!manifest`]},d=[`lime`,`orange`,`yellow`],f=[void 0,`azure`,`green`,`magenta`],p={argTypes:{color:{control:!1}},render:e=>(0,l.jsxs)(a,{children:[(0,l.jsxs)(a,{gap:`x-small`,children:[(0,l.jsx)(n,{id:`colours-default`,children:`12 van de 30 meldingen afgehandeld`}),(0,l.jsx)(c,{...e,"aria-labelledby":`colours-default`})]}),d.map(t=>(0,l.jsx)(r,{color:t,children:(0,l.jsx)(o,{paddingVertical:`large`,children:(0,l.jsx)(o.Cell,{span:`all`,children:(0,l.jsxs)(a,{gap:`x-small`,children:[(0,l.jsxs)(n,{id:`colours-${t}`,children:[`Contrast op `,t]}),(0,l.jsx)(c,{...e,"aria-labelledby":`colours-${t}`,color:`contrast`})]})})})},t)),f.map(t=>(0,l.jsx)(r,{color:t,children:(0,l.jsx)(o,{paddingVertical:`large`,children:(0,l.jsx)(o.Cell,{span:`all`,children:(0,l.jsxs)(a,{gap:`x-small`,children:[(0,l.jsxs)(n,{color:`inverse`,id:`colours-${t??`purple`}`,children:[`Inverse op `,t??`purple`]}),(0,l.jsx)(c,{...e,"aria-labelledby":`colours-${t??`purple`}`,color:`inverse`})]})})})},t??`purple`))]})},m=[`TemporaryColours`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  argTypes: {
    color: {
      control: false
    }
  },
  render: args => <Column>
      <Column gap="x-small">
        <Paragraph id="colours-default">12 van de 30 meldingen afgehandeld</Paragraph>
        <ProgressBar {...args} aria-labelledby="colours-default" />
      </Column>
      {contrastBackgrounds.map(background => <Spotlight color={background} key={background}>
          <Grid paddingVertical="large">
            <Grid.Cell span="all">
              <Column gap="x-small">
                <Paragraph id={\`colours-\${background}\`}>Contrast op {background}</Paragraph>
                <ProgressBar {...args} aria-labelledby={\`colours-\${background}\`} color="contrast" />
              </Column>
            </Grid.Cell>
          </Grid>
        </Spotlight>)}
      {inverseBackgrounds.map(background => <Spotlight color={background} key={background ?? 'purple'}>
          <Grid paddingVertical="large">
            <Grid.Cell span="all">
              <Column gap="x-small">
                <Paragraph color="inverse" id={\`colours-\${background ?? 'purple'}\`}>
                  Inverse op {background ?? 'purple'}
                </Paragraph>
                <ProgressBar {...args} aria-labelledby={\`colours-\${background ?? 'purple'}\`} color="inverse" />
              </Column>
            </Grid.Cell>
          </Grid>
        </Spotlight>)}
    </Column>
}`,...p.parameters?.docs?.source}}}})))()}h();export{p as TemporaryColours,m as __namedExportsOrder,u as default};