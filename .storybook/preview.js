import { createElement } from 'react'
import { MemoryRouter } from 'react-router-dom'
import { create } from 'storybook/theming'
import '../src/styles/main.scss'

// Thème Storybook aux couleurs du label (charte = DS) : rouge #DB0000 / mono #343434 sur blanc
export const parameters = {
  // Thème des pages docs (autodocs) aux couleurs de la charte — le manager a le sien dans .storybook/manager.js
  docs: {
    theme: create({
      base: 'light',
      colorPrimary: '#DB0000',
      colorSecondary: '#343434',
      appBg: '#FFFFFF',
      appContentBg: '#FFFFFF',
      appBorderColor: '#DB0000',
      textColor: '#343434',
      textInverseColor: '#FFFFFF',
      barTextColor: '#343434',
      barSelectedColor: '#DB0000',
      barBg: '#FFFFFF'
    })
  },
  controls: { expanded: true },
  backgrounds: { default: 'blanc', values: [{ name: 'blanc', value: '#FFFFFF' }] },
  actions: { argTypesRegex: '^on[A-Z].*' },
  a11y: { disable: false },
  options: {
    storySort: {
      order: [
        'Le Label Records',
        ['Welcome', 'Fondations', 'Composants', 'Patterns']
      ]
    }
  }
}

export const decorators = [(Story) => createElement(MemoryRouter, null, createElement(Story))]
