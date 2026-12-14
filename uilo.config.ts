import { defineUiloConfig } from '@uilo/config/docs';

export default defineUiloConfig({
  docs: {
    package: {
      kind: 'component',
      name: 'UCheckboxGroup',
      slug: 'checkbox-group',
      siteId: 'kit',
      sitePath: 'components/checkbox-group',
      category: { 'zh-CN': '表单', 'en-US': 'Form' },
      since: '0.2.0',
      examplesOrder: ['BasicDemo', 'FeaturesDemo'],
      readmeBanner: {
        light: './assets/uilo-kit-lockup.svg',
        dark: './assets/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
