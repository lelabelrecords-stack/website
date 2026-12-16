import { createElement } from 'react'
import { MemoryRouter } from 'react-router-dom'
import { create } from 'storybook/theming'
import '../src/styles/main.scss'

// Thème Storybook aux couleurs du label (charte = DS) : rouge #DB0000 / mono #343434 sur blanc
export const parameters = {
  theme: create({
    base: 'light',
    brandTitle: 'Le Label Records — Design system',
    brandImage: '/assets/brand/logo-mono.svg',
    brandUrl: 'https://le-label.org',
    brandTarget: '_blank',
    colorPrimary: '#DB0000',
    colorSecondary: '#343434',
    appBg: '#FFFFFF',
    appContentBg: '#FFFFFF',
    appPreviewBg: '#FFFFFF',
    appBorderColor: '#DB0000',
    textColor: '#343434',
    textInverseColor: '#FFFFFF',
    textMutedColor: '#343434',
    barTextColor: '#343434',
    barBg: '#FFFFFF',
    barSelectedColor: '#DB0000',
    barHoverColor: '#F9DEDE'
  }),
  controls: { expanded: true },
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
