import { createApp } from "vue";
import App from "./App.vue";

// Create the root Vue app
const app = createApp(App);

// Load PrimeVue components
import PrimeVue from "primevue/config";

// Vue Use
app.use(PrimeVue);

app.mount("#app");
