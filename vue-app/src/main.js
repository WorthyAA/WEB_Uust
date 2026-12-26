import { createApp } from "vue";
import { createPinia } from "pinia";
import router from "./router/index.js";
import { useAppointmentStore, STORAGE_KEY } from "./stores/appointment.js";
import "./assets/scss/style.scss";
import App from "./App.vue";

const app = createApp(App);

app.use(createPinia());
app.use(router);

const appointmentStore = useAppointmentStore();
appointmentStore.$subscribe((mutation, state) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.appointments));
});

app.mount("#app");