import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import storePlugin, { store } from './store';
import './assets/styles/main.css';

const app = createApp(App);
app.use(router);
app.use(storePlugin);
app.provide('store', store);
app.mount('#app');