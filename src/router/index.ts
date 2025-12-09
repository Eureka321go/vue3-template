import { createRouter, createWebHistory } from "vue-router";
import {routes} from "@/router/route.ts";

const router = createRouter({
    history: createWebHistory(),
    routes,
});

router.beforeEach((to, _ , next) => {
    if (to.meta.requiresAuth) {
        const isAuthenticated = localStorage.getItem('isAuthenticated'); // 模拟认证
        if (!isAuthenticated) {
            next({ name: 'Login' }); // 如果未认证，重定向到登录页面
        } else {
            next(); // 认证通过，继续路由跳转
        }
    } else {
        next(); // 不需要认证，继续路由跳转
    }
});

// 全局后置守卫
router.afterEach((to, from) => {
    console.log(`从 ${from.path} 跳转到 ${to.path}`);
});

export default router;