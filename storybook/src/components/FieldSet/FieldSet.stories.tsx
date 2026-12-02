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
    legend: 'Wat is uw naam?',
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
  render: (args) => (
    <FieldSet {...args}>
      <Field>
        <Label htmlFor="input-a1" inFieldSet>
          Voornaam
        </Label>
        {args.invalid && <ErrorMessage id="error-a1">Vul uw voornaam in.</ErrorMessage>}
        <TextInput
          aria-describedby={args.invalid ? 'error-a1' : undefined}
          aria-required="true"
          id="input-a1"
          invalid={args.invalid}
          value={givenName}
        />
      </Field>
      <Field>
        <Label htmlFor="input-a2" inFieldSet>
          Achternaam
        </Label>
        {args.invalid && <ErrorMessage id="error-a2">Vul uw achternaam in.</ErrorMessage>}
        <TextInput
          aria-describedby={args.invalid ? 'error-a2' : undefined}
          aria-required="true"
          id="input-a2"
          invalid={args.invalid}
          value={familyName}
        />
      </Field>
    </FieldSet>
  ),
}

export const WithDescription: Story = {
  render: (args) => (
    <FieldSet aria-describedby="description-b" {...args}>
      <Paragraph id="description-b">Vul uw naam in zoals in uw paspoort staat.</Paragraph>
      <Field>
        <Label htmlFor="input-b1" inFieldSet>
          Voornaam
        </Label>
        {args.invalid && <ErrorMessage id="error-b1">Vul uw voornaam in.</ErrorMessage>}
        <TextInput
          aria-describedby={args.invalid ? 'error-b1' : undefined}
          aria-required="true"
          id="input-b1"
          invalid={args.invalid}
          value={givenName}
        />
      </Field>
      <Field>
        <Label htmlFor="input-b2" inFieldSet>
          Achternaam
        </Label>
        {args.invalid && <ErrorMessage id="error-b2">Vul uw achternaam in.</ErrorMessage>}
        <TextInput
          aria-describedby={args.invalid ? 'error-b2' : undefined}
          aria-required="true"
          id="input-b2"
          invalid={args.invalid}
          value={familyName}
        />
      </Field>
    </FieldSet>
  ),
}

export const WithHint: Story = {
  args: {
    hint: 'verplicht',
    optional: false,
  },
  render: (args) => (
    <FieldSet {...args}>
      <Field>
        <Label htmlFor="input-b3" inFieldSet>
          Voornaam
        </Label>
        {args.invalid && <ErrorMessage id="error-b3">Vul uw voornaam in.</ErrorMessage>}
        <TextInput
          aria-describedby={args.invalid ? 'error-b3' : undefined}
          aria-required="true"
          id="input-b3"
          invalid={args.invalid}
          value={givenName}
        />
      </Field>
      <Field>
        <Label htmlFor="input-b4" inFieldSet>
          Achternaam
        </Label>
        {args.invalid && <ErrorMessage id="error-b4">Vul uw achternaam in.</ErrorMessage>}
        <TextInput
          aria-describedby={args.invalid ? 'error-b4' : undefined}
          aria-required="true"
          id="input-b4"
          invalid={args.invalid}
          value={familyName}
        />
      </Field>
    </FieldSet>
  ),
}

export const WithHeadingInLegend: Story = {
  args: {
    legendIsPageHeading: true,
  },
  render: (args) => (
    <FieldSet {...args}>
      <Field>
        <Label htmlFor="input-h1" inFieldSet>
          Voornaam
        </Label>
        {args.invalid && <ErrorMessage id="error-h1">Vul uw voornaam in.</ErrorMessage>}
        <TextInput
          aria-describedby={args.invalid ? 'error-h1' : undefined}
          aria-required="true"
          id="input-h1"
          invalid={args.invalid}
          value={givenName}
        />
      </Field>
      <Field>
        <Label htmlFor="input-h2" inFieldSet>
          Achternaam
        </Label>
        {args.invalid && <ErrorMessage id="error-h2">Vul uw achternaam in.</ErrorMessage>}
        <TextInput
          aria-describedby={args.invalid ? 'error-h2' : undefined}
          aria-required="true"
          id="input-h2"
          invalid={args.invalid}
          value={familyName}
        />
      </Field>
    </FieldSet>
  ),
}

export const WithValidation: Story = {
  args: {
    invalid: true,
  },
  render: (args) => (
    <FieldSet aria-describedby="description-c" legend={args.legend}>
      <Paragraph id="description-c">Vul uw naam in zoals in uw paspoort staat.</Paragraph>
      <Field invalid={args.invalid}>
        <Label htmlFor="input-c1" inFieldSet>
          Voornaam
        </Label>
        {args.invalid && <ErrorMessage id="error-c1">Vul uw voornaam in.</ErrorMessage>}
        <TextInput
          aria-describedby={args.invalid ? 'error-c1' : undefined}
          aria-required="true"
          id="input-c1"
          invalid={args.invalid}
          value=""
        />
      </Field>
      <Field invalid={args.invalid}>
        <Label htmlFor="input-c2" inFieldSet>
          Achternaam
        </Label>
        {args.invalid && <ErrorMessage id="error-c2">Vul uw achternaam in.</ErrorMessage>}
        <TextInput
          aria-describedby={args.invalid ? 'error-c2' : undefined}
          aria-required="true"
          id="input-c2"
          invalid={args.invalid}
          value=""
        />
      </Field>
    </FieldSet>
  ),
}

export const Disabled: Story = {
  args: {
    disabled: true,
  },
  render: (args) => (
    <FieldSet {...args}>
      <Field>
        <Label htmlFor="input-d1" inFieldSet>
          Voornaam
        </Label>
        <TextInput id="input-d1" value={givenName} />
      </Field>
      <Field>
        <Label htmlFor="input-d2" inFieldSet>
          Achternaam
        </Label>
        <TextInput id="input-d2" value={familyName} />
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
        aria-labelledby={invalid ? 'fieldset-i2 error-i2' : undefined}
        id="fieldset-i2"
        inFieldSet
        invalid={invalid}
        legend="Waar vindt het plaats?"
      >
        {invalid && <ErrorMessage id="error-i2">Geef aan waar uw evenement plaatsvindt.</ErrorMessage>}
        <Column gap="x-small">
          <Checkbox invalid={invalid} name="location-i" value="straat">
            Op straat
          </Checkbox>
          <Checkbox invalid={invalid} name="location-i" value="park">
            In een park
          </Checkbox>
          <Checkbox invalid={invalid} name="location-i" value="water">
            Op het water
          </Checkbox>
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
        aria-labelledby={invalid ? 'fieldset-j2 error-j2' : undefined}
        id="fieldset-j2"
        inFieldSet
        invalid={invalid}
        legend="Waar vindt het plaats?"
      >
        {invalid && <ErrorMessage id="error-j2">Geef aan waar uw evenement plaatsvindt.</ErrorMessage>}
        <Column gap="x-small">
          <Checkbox invalid={invalid} name="location-j" value="straat">
            Op straat
          </Checkbox>
          <Checkbox invalid={invalid} name="location-j" value="park">
            In een park
          </Checkbox>
          <Checkbox invalid={invalid} name="location-j" value="water">
            Op het water
          </Checkbox>
        </Column>
      </FieldSet>
    </FieldSet>
  ),
}
