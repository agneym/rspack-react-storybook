import { mergeRsbuildConfig } from "@rsbuild/core";
import type { StorybookConfig } from "storybook-react-rsbuild";
import { pluginReact } from "@rsbuild/plugin-react";

const config: StorybookConfig = {
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
  addons: ["@storybook/addon-a11y", "@storybook/addon-docs"],
  framework: "storybook-react-rsbuild",
  rsbuildFinal: (config) => {
    // Customize the final Rsbuild config here
    return mergeRsbuildConfig(config, {
      plugins: [
        pluginReact({
          swcReactOptions: {
            runtime: "automatic",
          },
        }),
      ],
    });
  },
};
export default config;
