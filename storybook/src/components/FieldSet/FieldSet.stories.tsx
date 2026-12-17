/**
 * @license EUPL-1.2+
 * Copyright Gemeente Amsterdam
 */

import type { Meta, StoryObj } from '@storybook/react-vite'

import {
  Checkbox,
  Column,
  ErrorMessage,
  Field,
  Label,
  Paragraph,
  Radio,
  TextArea,
  TextInput,
} from '@amsterdam/design-system-react'
import { FieldSet } from '@amsterdam/design-system-react/src'

import { disabledArgType } from '#storybook/_common/argTypes'
import { exampleFamilyName, exampleGivenName } from '#storybook/_common/exampleContent'

const familyName = exampleFamilyName()
const givenName = exampleGivenName()

const meta = {
  title: 'Components/Forms/Field Set',
  component: FieldSet,
  args: {
    disabled: false,
    invalid: false,
    legend: 'Hoe wilt u bericht krijgen?',
  },
  argTypes: {
    disabled: disabledArgType,
  },
  decorators: [
    (Story) => (
      <form>
        <Story />
      </form>
    ),
  ],
} satisfies Meta<typeof FieldSet>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: ({ invalid, ...args }) => (
    <FieldSet aria-labelledby={invalid ? 'fieldset-a error-a' : undefined} id="fieldset-a" {...args}>
      {invalid && <ErrorMessage id="error-a">Kies hoe u bericht wilt krijgen.</ErrorMessage>}
      <Column gap="x-small">
        <Checkbox aria-required="true" invalid={invalid} name="contact-a" value="email">
          Per e-mail
        </Checkbox>
        <Checkbox aria-required="true" invalid={invalid} name="contact-a" value="sms">
          Per sms
        </Checkbox>
        <Checkbox aria-required="true" invalid={invalid} name="contact-a" value="letter">
          Per brief
        </Checkbox>
      </Column>
    </FieldSet>
  ),
}

export const WithDescription: Story = {
  render: ({ invalid, ...args }) => (
    <FieldSet aria-labelledby={`fieldset-b description-b${invalid ? ' error-b' : ''}`} id="fieldset-b" {...args}>
      <Paragraph id="description-b">U kunt meer dan één antwoord kiezen.</Paragraph>
      {invalid && <ErrorMessage id="error-b">Kies hoe u bericht wilt krijgen.</ErrorMessage>}
      <Column gap="x-small">
        <Checkbox aria-required="true" invalid={invalid} name="contact-b" value="email">
          Per e-mail
        </Checkbox>
        <Checkbox aria-required="true" invalid={invalid} name="contact-b" value="sms">
          Per sms
        </Checkbox>
        <Checkbox aria-required="true" invalid={invalid} name="contact-b" value="letter">
          Per brief
        </Checkbox>
      </Column>
    </FieldSet>
  ),
}

export const WithHint: Story = {
  args: {
    optional: true,
  },
  argTypes: {
    invalid: {
      table: { disable: true },
    },
  },
  render: (args) => (
    <FieldSet {...args} invalid={false}>
      <Column gap="x-small">
        <Checkbox name="contact-hint" value="email">
          Per e-mail
        </Checkbox>
        <Checkbox name="contact-hint" value="sms">
          Per sms
        </Checkbox>
        <Checkbox name="contact-hint" value="letter">
          Per brief
        </Checkbox>
      </Column>
    </FieldSet>
  ),
}

export const WithHeadingInLegend: Story = {
  args: {
    legendIsPageHeading: true,
  },
  render: ({ invalid, ...args }) => (
    <FieldSet aria-labelledby={invalid ? 'fieldset-h error-h' : undefined} id="fieldset-h" {...args}>
      {invalid && <ErrorMessage id="error-h">Kies hoe u bericht wilt krijgen.</ErrorMessage>}
      <Column gap="x-small">
        <Checkbox aria-required="true" invalid={invalid} name="contact-heading" value="email">
          Per e-mail
        </Checkbox>
        <Checkbox aria-required="true" invalid={invalid} name="contact-heading" value="sms">
          Per sms
        </Checkbox>
        <Checkbox aria-required="true" invalid={invalid} name="contact-heading" value="letter">
          Per brief
        </Checkbox>
      </Column>
    </FieldSet>
  ),
}

export const WithValidation: Story = {
  args: {
    invalid: true,
  },
  render: ({ invalid, ...args }) => (
    <FieldSet aria-labelledby={`fieldset-c${invalid ? ' error-c' : ''}`} id="fieldset-c" invalid={invalid} {...args}>
      {invalid && <ErrorMessage id="error-c">Kies hoe u bericht wilt krijgen.</ErrorMessage>}
      <Column gap="x-small">
        <Checkbox aria-required="true" invalid={invalid} name="contact-c" value="email">
          Per e-mail
        </Checkbox>
        <Checkbox aria-required="true" invalid={invalid} name="contact-c" value="sms">
          Per sms
        </Checkbox>
        <Checkbox aria-required="true" invalid={invalid} name="contact-c" value="letter">
          Per brief
        </Checkbox>
      </Column>
    </FieldSet>
  ),
}

export const Disabled: Story = {
  args: {
    disabled: true,
  },
  argTypes: {
    invalid: {
      table: { disable: true },
    },
  },
  render: (args) => (
    <FieldSet {...args} invalid={false}>
      <Column gap="x-small">
        <Checkbox name="contact-disabled" value="email">
          Per e-mail
        </Checkbox>
        <Checkbox name="contact-disabled" value="sms">
          Per sms
        </Checkbox>
        <Checkbox name="contact-disabled" value="letter">
          Per brief
        </Checkbox>
      </Column>
    </FieldSet>
  ),
}

export const WithNameFields: Story = {
  args: {
    legend: 'Wat is uw naam?',
  },
  render: ({ invalid, ...args }) => (
    <FieldSet {...args} invalid={false}>
      <Field invalid={invalid}>
        <Label htmlFor="input-name-given" inFieldSet>
          Voornaam
        </Label>
        {invalid && <ErrorMessage id="error-name-given">Vul uw voornaam in.</ErrorMessage>}
        <TextInput
          aria-describedby={invalid ? 'error-name-given' : undefined}
          aria-required="true"
          defaultValue={givenName}
          id="input-name-given"
          invalid={invalid}
        />
      </Field>
      <Field invalid={invalid}>
        <Label htmlFor="input-name-family" inFieldSet>
          Achternaam
        </Label>
        {invalid && <ErrorMessage id="error-name-family">Vul uw achternaam in.</ErrorMessage>}
        <TextInput
          aria-describedby={invalid ? 'error-name-family' : undefined}
          aria-required="true"
          defaultValue={familyName}
          id="input-name-family"
          invalid={invalid}
        />
      </Field>
    </FieldSet>
  ),
}

export const InAFieldSet: Story = {
  args: {
    legend: 'Uw evenement',
  },
  render: ({ invalid, ...args }) => (
    <FieldSet {...args}>
      <Field>
        <Label htmlFor="input-i1" inFieldSet>
          Wat gaat u organiseren?
        </Label>
        <TextArea cols={42} id="input-i1" />
      </Field>
      <FieldSet
        aria-describedby={invalid ? 'error-i2' : undefined}
        inFieldSet
        invalid={invalid}
        legend="Waar vindt het plaats?"
        role="radiogroup"
      >
        {invalid && <ErrorMessage id="error-i2">Geef aan waar uw evenement plaatsvindt.</ErrorMessage>}
        <Column gap="x-small">
          <Radio aria-required="true" invalid={invalid} name="location-i" value="straat">
            Op straat
          </Radio>
          <Radio aria-required="true" invalid={invalid} name="location-i" value="park">
            In een park
          </Radio>
          <Radio aria-required="true" invalid={invalid} name="location-i" value="water">
            Op het water
          </Radio>
        </Column>
      </FieldSet>
    </FieldSet>
  ),
}

export const InAFieldSetWithValidation: Story = {
  args: {
    invalid: true,
    legend: 'Uw evenement',
  },
  render: ({ invalid, ...args }) => (
    <FieldSet {...args}>
      <Field>
        <Label htmlFor="input-j1" inFieldSet>
          Wat gaat u organiseren?
        </Label>
        <TextArea cols={42} defaultValue="Een buurtfeest met muziek en een rommelmarkt." id="input-j1" />
      </Field>
      <FieldSet
        aria-describedby={invalid ? 'error-j2' : undefined}
        inFieldSet
        invalid={invalid}
        legend="Waar vindt het plaats?"
        role="radiogroup"
      >
        {invalid && <ErrorMessage id="error-j2">Geef aan waar uw evenement plaatsvindt.</ErrorMessage>}
        <Column gap="x-small">
          <Radio aria-required="true" invalid={invalid} name="location-j" value="straat">
            Op straat
          </Radio>
          <Radio aria-required="true" invalid={invalid} name="location-j" value="park">
            In een park
          </Radio>
          <Radio aria-required="true" invalid={invalid} name="location-j" value="water">
            Op het water
          </Radio>
        </Column>
      </FieldSet>
    </FieldSet>
  ),
}
