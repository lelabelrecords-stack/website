import { create } from 'storybook/theming/create'

// Manager Storybook aux couleurs de la charte Le Label Records : rouge #DB0000 / mono #343434 sur blanc
export default create({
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
})
