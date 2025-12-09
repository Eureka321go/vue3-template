import type {RouteRecordRaw} from "vue-router";

export const routes: RouteRecordRaw[] = [
    {
        path: "/",
        name: "Home",
        component: () => import("@/views/Home.vue"),
        meta: { requiresAuth: false, keepAlive: true },
    },
    {
        path: "/about",
        name: "About",
        component: () => import("@/views/About.vue"),
        meta: { requiresAuth: false },
    },
    {
        path: '/:pathMatch(.*)*',
        name: 'NotFound',
        component: () => import("@/views/NotFound.vue"),
    },
];