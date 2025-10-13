import type { StorybookConfig } from '@storybook/vue3-vite';

const config: StorybookConfig = {
  stories: [
    "../src/components/ui/**/*.stories.@(ts|tsx)",
    "../src/design/**/*.mdx",
  ],

  addons: [
    "@storybook/addon-a11y",
    "@storybook/addon-docs"
  ],

  framework: {
    name: "@storybook/vue3-vite",
    options: {}
  }
};

export default config;
