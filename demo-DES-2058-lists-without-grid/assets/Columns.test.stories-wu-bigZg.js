import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-pByjoP3I.js";import{t as n}from"./jsx-runtime-BG4KOiPz.js";import{A as r,nt as i}from"./index.esm-Cq2q7BnC.js";import{a,c as o,l as s,o as c,s as l}from"./Columns.stories-CJUcichJ.js";var u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{i(),s(),a(),u=n(),d=t(),{expect:f,within:p}=__STORYBOOK_MODULE_TEST__,m={...c,title:`Components/Layout/Columns`},h=[`Afval`,`Bestuur en organisatie`,`Atletiekgebouw met ruimte voor vergaderen, wedstrijdsecretariaat, 2 kleedkamers, invalidentoilet en ruimte voor scheidsrechters en EHBO`,`Burgerzaken`,`Leefomgeving`,`Multifunctioneel verenigingsgebouw met 8 kleedkamers en sportkantine`,`Ondernemen`,`Parkeren`,`Wonen, bouwen en verbouwen`],g=(0,u.jsx)(`ul`,{children:h.map(e=>(0,u.jsx)(`li`,{children:e},e))}),_={play:async({canvasElement:e,step:t})=>{await t(`Columns: keep link list items aligned and unbroken`,async()=>{await e.ownerDocument.fonts.ready;let t=p(e.querySelector(`.ams-link-list`)),n=t.getAllByRole(`listitem`),r=t.getAllByRole(`link`),i=n.map(e=>e.getBoundingClientRect()),a=i[0].top;for(let[e,t]of i.entries()){(e===0||Math.abs(t.left-i[e-1].left)>1)&&await f(Math.abs(t.top-a)).toBeLessThan(1);let n=r[e].getBoundingClientRect();await f(n.top).toBeGreaterThanOrEqual(t.top),await f(n.bottom).toBeLessThanOrEqual(t.bottom)}})},render:e=>(0,u.jsxs)(`div`,{className:`_ams-tests-stack`,children:[(0,u.jsx)(l,{...e,children:g}),o.map(t=>(0,d.createElement)(l,{...e,count:t,key:t},g)),(0,u.jsx)(l,{...e,count:{narrow:1,medium:2,wide:3},children:g}),(0,u.jsx)(l,{children:(0,u.jsx)(r,{children:h.map(e=>(0,u.jsx)(r.Link,{href:`#`,children:e},e))})})]}),tags:[`!dev`,`!autodocs`,`!manifest`]},v=[`Test`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  /*
   * Built by hand, because a generated matrix cannot produce the object form of \`count\`.
   * Chromatic snapshots a wide window: a number writes a \`-medium\` class, so the object shows the \`-wide\` one.
   */
  play: async ({
    canvasElement,
    step
  }) => {
    await step('Columns: keep link list items aligned and unbroken', async () => {
      await canvasElement.ownerDocument.fonts.ready;
      const linkList = within(canvasElement.querySelector('.ams-link-list') as HTMLElement);
      const items = linkList.getAllByRole('listitem');
      const links = linkList.getAllByRole('link');
      const rects = items.map(item => item.getBoundingClientRect());
      const firstTop = rects[0].top;
      for (const [index, rect] of rects.entries()) {
        if (index === 0 || Math.abs(rect.left - rects[index - 1].left) > 1) {
          await expect(Math.abs(rect.top - firstTop)).toBeLessThan(1);
        }
        const linkRect = links[index].getBoundingClientRect();
        await expect(linkRect.top).toBeGreaterThanOrEqual(rect.top);
        await expect(linkRect.bottom).toBeLessThanOrEqual(rect.bottom);
      }
    });
  },
  render: args => <div className="_ams-tests-stack">
      <Columns {...args}>{list}</Columns>
      {columnsCounts.map(count => <Columns {...args} count={count} key={count}>
          {list}
        </Columns>)}
      <Columns {...args} count={{
      narrow: 1,
      medium: 2,
      wide: 3
    }}>
        {list}
      </Columns>
      <Columns>
        <LinkList>
          {items.map(item => <LinkList.Link href="#" key={item}>
              {item}
            </LinkList.Link>)}
        </LinkList>
      </Columns>
    </div>,
  tags: ['!dev', '!autodocs', '!manifest']
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as Test,v as __namedExportsOrder,m as default};