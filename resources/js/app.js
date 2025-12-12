import './bootstrap';
import { createApp } from 'vue';
import { createRouter, createWebHistory, createMemoryHistory } from 'vue-router';
import App from './App.vue';

// Import components
import Home from './components/Home.vue';
import Products from './components/Products.vue';
import About from './components/About.vue';
import Contact from './components/Contact.vue';

// Create router
const routes = [
    { path: '/', component: Home },
    { path: '/products', component: Products },
    { path: '/about', component: About },
    { path: '/contact', component: Contact },
    { path: '/:pathMatch(.*)*', component: Home }
];

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes
});

// Create app
const app = createApp(App);
app.use(router);
app.mount('#app');
