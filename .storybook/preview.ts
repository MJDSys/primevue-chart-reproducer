import { setup } from "@storybook/vue3-vite";
import type { Preview } from "@storybook/vue3-vite";

import PrimeVue from "primevue/config";

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

setup((app) => app.use(PrimeVue));

export default preview;
