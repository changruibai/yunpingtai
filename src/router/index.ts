import { createRouter, createWebHashHistory } from 'vue-router';
import BasicLayout from "../layout/BasicLayout.vue";
import Main from "../pages/Main.vue";
import Test from "../pages/Test.vue";
import Login from "../pages/Login.vue";
// import DigitalTwin from "../pages/DigitalTwin.vue"; 

const routes = [
    {
        path: '/',
        redirect: '/login',
    },
            {
                path: '/login',
                component: Login,
            },
    {
        path: '/',
        component: BasicLayout,
        children: [
            {
                path: '/index',
                component: Main,
            },
            {
                path: '/test',
                component: Test,
            },
        ]
    },
]


const router = createRouter({
    history: createWebHashHistory(),
    routes,
});

export default router;
