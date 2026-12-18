import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t}from"./iframe-SVung89l.js";import{I as n,Z as r}from"./index.esm-v6CAU5hS.js";import{n as i,t as a}from"./renderComponentVariants-Dqm8d2RC.js";import{n as o,t as s}from"./Tabs-BV6iqdio.js";import{a as c,i as l}from"./Tabs.stories-Dge15vOm.js";var u,d,f,p,m;function h(){return(h=e((()=>{r(),o(),a(),l(),u=t(),{expect:d}=__STORYBOOK_MODULE_TEST__,f={...c,title:`Components/Containers/Tabs`},p={args:{activeTab:`Gegevens`,children:[(0,u.jsxs)(s.List,{children:[(0,u.jsx)(s.Button,{"aria-controls":`Gegevens`,"data-testid":`gegevens`,icon:n,children:`Gegevens`}),(0,u.jsx)(s.Button,{"aria-controls":`Aanslagen`,badge:{color:`lime`,label:`Nieuw`},"data-testid":`aanslagen`,children:`Aanslagen`}),(0,u.jsx)(s.Button,{"aria-controls":`Acties`,children:`Acties`})]},1),(0,u.jsx)(s.Panel,{id:`Gegevens`,children:(0,u.jsx)(`p`,{"data-testid":`gegevens-panel`,children:`Veel Amsterdammers in de bijstand zijn huiverig om te gaan werken. Ze denken dat ze dan minder geld krijgen, bijvoorbeeld omdat ze hun toeslagen verliezen. Voor deze mensen ontwikkelen we de ‘garantieknop’. Als mensen in de bijstand beginnen met werken en binnen 6 maanden hun baan verliezen, kunnen zij met de ‘garantieknop’ meteen weer bijstand krijgen als dat nodig is. Dit zorgt ervoor dat zij minder stress hebben. Het wordt zo makkelijker om weer een nieuwe baan te zoeken.`})},2),(0,u.jsx)(s.Panel,{id:`Aanslagen`,children:(0,u.jsx)(`p`,{"data-testid":`aanslagen-panel`,children:`Daarom organiseren we in 2024 het burgerberaad schone stad, waarin 150 Amsterdammers in gesprek gaan over hoe we de stad beter schoonhouden. Wat vinden Amsterdammers belangrijk? Welke oplossingen zien zij? Hier zijn we benieuwd naar. Want elke Amsterdammer heeft afval en moet het kwijt. Wij kunnen als gemeente veel van deze afvalexperts leren.`})},3),(0,u.jsx)(s.Panel,{id:`Acties`,children:(0,u.jsx)(`p`,{children:`Afgelopen maand konden bewoners hun reactie op de plannen geven tijdens informatiebijeenkomsten. Online kunt u tot en met 31 oktober reageren via amsterdam.nl/oranjeloper. Daar vindt u ook een overzicht van alle werkzaamheden die op de planning staan. En u kunt zich inschrijven voor de digitale nieuwsbrief.`})},4)]},play:async({canvas:e,userEvent:t})=>{await new Promise(e=>setTimeout(e,500));let[n]=e.getAllByTestId(`gegevens-panel`),[r]=e.getAllByTestId(`aanslagen`);await d(n).toBeVisible(),await t.click(r),await new Promise(e=>setTimeout(e,500)),await d(e.getAllByTestId(`aanslagen-panel`)[0]).toBeVisible(),await d(n).not.toBeVisible()},render:(e,t)=>i(s,{args:e},t),tags:[`!dev`,`!autodocs`,`!manifest`]},m=[`Test`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    activeTab: 'Gegevens',
    children: [<Tabs.List key={1}>
        <Tabs.Button aria-controls="Gegevens" data-testid="gegevens" icon={PersonIcon}>
          Gegevens
        </Tabs.Button>
        <Tabs.Button aria-controls="Aanslagen" badge={{
        color: 'lime',
        label: 'Nieuw'
      }} data-testid="aanslagen">
          Aanslagen
        </Tabs.Button>
        <Tabs.Button aria-controls="Acties">Acties</Tabs.Button>
      </Tabs.List>, <Tabs.Panel id="Gegevens" key={2}>
        <p data-testid="gegevens-panel">
          Veel Amsterdammers in de bijstand zijn huiverig om te gaan werken. Ze denken dat ze dan minder geld krijgen,
          bijvoorbeeld omdat ze hun toeslagen verliezen. Voor deze mensen ontwikkelen we de ‘garantieknop’. Als mensen
          in de bijstand beginnen met werken en binnen 6 maanden hun baan verliezen, kunnen zij met de ‘garantieknop’
          meteen weer bijstand krijgen als dat nodig is. Dit zorgt ervoor dat zij minder stress hebben. Het wordt zo
          makkelijker om weer een nieuwe baan te zoeken.
        </p>
      </Tabs.Panel>, <Tabs.Panel id="Aanslagen" key={3}>
        <p data-testid="aanslagen-panel">
          Daarom organiseren we in 2024 het burgerberaad schone stad, waarin 150 Amsterdammers in gesprek gaan over hoe
          we de stad beter schoonhouden. Wat vinden Amsterdammers belangrijk? Welke oplossingen zien zij? Hier zijn we
          benieuwd naar. Want elke Amsterdammer heeft afval en moet het kwijt. Wij kunnen als gemeente veel van deze
          afvalexperts leren.
        </p>
      </Tabs.Panel>, <Tabs.Panel id="Acties" key={4}>
        <p>
          Afgelopen maand konden bewoners hun reactie op de plannen geven tijdens informatiebijeenkomsten. Online kunt u
          tot en met 31 oktober reageren via amsterdam.nl/oranjeloper. Daar vindt u ook een overzicht van alle
          werkzaamheden die op de planning staan. En u kunt zich inschrijven voor de digitale nieuwsbrief.
        </p>
      </Tabs.Panel>]
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await new Promise(resolve => setTimeout(resolve, 500)); // This delay is required to finish the first tab opening

    // The matrix renders these children once per configuration, so every test id repeats.
    // Take the first of each, which keeps the interaction within one set of tabs.
    const [gegevensParagraph] = canvas.getAllByTestId('gegevens-panel');
    const [aanslagenTab] = canvas.getAllByTestId('aanslagen');
    await expect(gegevensParagraph).toBeVisible();
    await userEvent.click(aanslagenTab);
    await new Promise(resolve => setTimeout(resolve, 500)); // This delay is required to finish the second tab opening
    await expect(canvas.getAllByTestId('aanslagen-panel')[0]).toBeVisible();
    await expect(gegevensParagraph).not.toBeVisible();
  },
  render: (args, context) => renderComponentVariants(Tabs, {
    args
  }, context),
  tags: ['!dev', '!autodocs', '!manifest']
}`,...p.parameters?.docs?.source}}}})))()}h();export{p as Test,m as __namedExportsOrder,f as default};