import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t}from"./iframe-BvLLUNfx.js";import{n,t as r}from"./renderComponentVariants-tp_krptN.js";import{n as i,t as a}from"./Tabs-ClTHckNe.js";import{a as o,i as s,n as c}from"./Tabs.stories-CjkbZOUl.js";var l,u,d,f,p,m;function h(){return(h=e((()=>{i(),r(),s(),l=t(),{expect:u}=__STORYBOOK_MODULE_TEST__,d={...o,title:`Components/Containers/Tabs`},f={...c,play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`tab`,{name:`Documenten 3`});await t.click(n),await u(n).toHaveAttribute(`aria-selected`,`true`),await u(e.getByRole(`tabpanel`,{name:`Documenten 3`})).toBeVisible()},tags:[`!dev`,`!autodocs`,`!manifest`]},p={args:{activeTab:`Gegevens`,children:[(0,l.jsxs)(a.List,{children:[(0,l.jsx)(a.Button,{"aria-controls":`Gegevens`,"data-testid":`gegevens`,children:`Gegevens`}),(0,l.jsx)(a.Button,{"aria-controls":`Aanslagen`,"data-testid":`aanslagen`,children:`Aanslagen`}),(0,l.jsx)(a.Button,{"aria-controls":`Acties`,children:`Acties`})]},1),(0,l.jsx)(a.Panel,{id:`Gegevens`,children:(0,l.jsx)(`p`,{"data-testid":`gegevens-panel`,children:`Veel Amsterdammers in de bijstand zijn huiverig om te gaan werken. Ze denken dat ze dan minder geld krijgen, bijvoorbeeld omdat ze hun toeslagen verliezen. Voor deze mensen ontwikkelen we de ‘garantieknop’. Als mensen in de bijstand beginnen met werken en binnen 6 maanden hun baan verliezen, kunnen zij met de ‘garantieknop’ meteen weer bijstand krijgen als dat nodig is. Dit zorgt ervoor dat zij minder stress hebben. Het wordt zo makkelijker om weer een nieuwe baan te zoeken.`})},2),(0,l.jsx)(a.Panel,{id:`Aanslagen`,children:(0,l.jsx)(`p`,{"data-testid":`aanslagen-panel`,children:`Daarom organiseren we in 2024 het burgerberaad schone stad, waarin 150 Amsterdammers in gesprek gaan over hoe we de stad beter schoonhouden. Wat vinden Amsterdammers belangrijk? Welke oplossingen zien zij? Hier zijn we benieuwd naar. Want elke Amsterdammer heeft afval en moet het kwijt. Wij kunnen als gemeente veel van deze afvalexperts leren.`})},3),(0,l.jsx)(a.Panel,{id:`Acties`,children:(0,l.jsx)(`p`,{children:`Afgelopen maand konden bewoners hun reactie op de plannen geven tijdens informatiebijeenkomsten. Online kunt u tot en met 31 oktober reageren via amsterdam.nl/oranjeloper. Daar vindt u ook een overzicht van alle werkzaamheden die op de planning staan. En u kunt zich inschrijven voor de digitale nieuwsbrief.`})},4)]},play:async({canvas:e,userEvent:t})=>{await new Promise(e=>setTimeout(e,500));let[n]=e.getAllByTestId(`gegevens-panel`),[r]=e.getAllByTestId(`aanslagen`);await u(n).toBeVisible(),await t.click(r),await new Promise(e=>setTimeout(e,500)),await u(e.getAllByTestId(`aanslagen-panel`)[0]).toBeVisible(),await u(n).not.toBeVisible()},render:(e,t)=>n(a,{args:e},t),tags:[`!dev`,`!autodocs`,`!manifest`]},m=[`TestWithBadges`,`Test`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  ...withBadgesStory,
  play: async ({
    canvas,
    userEvent
  }) => {
    const tab = canvas.getByRole('tab', {
      name: 'Documenten 3'
    });
    await userEvent.click(tab);
    await expect(tab).toHaveAttribute('aria-selected', 'true');
    await expect(canvas.getByRole('tabpanel', {
      name: 'Documenten 3'
    })).toBeVisible();
  },
  tags: ['!dev', '!autodocs', '!manifest']
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    activeTab: 'Gegevens',
    children: [<Tabs.List key={1}>
        <Tabs.Button aria-controls="Gegevens" data-testid="gegevens">
          Gegevens
        </Tabs.Button>
        <Tabs.Button aria-controls="Aanslagen" data-testid="aanslagen">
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
}`,...p.parameters?.docs?.source}}}})))()}h();export{p as Test,f as TestWithBadges,m as __namedExportsOrder,d as default};