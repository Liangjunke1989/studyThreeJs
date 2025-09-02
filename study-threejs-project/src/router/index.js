import Vue from 'vue';
import Router from 'vue-router';
import Home from '../views/Home.vue'; // 假设你有一个 Home.vue 组件在 views 文件夹中
import About from '../views/About.vue'; // 假设你有一个 About.vue 组件在 views 文件夹中


export default new Router({
    mode: 'history', // 使用 HTML5 History 模式，需要后端正确配置
    routes: [
        {
            path: '/',
            name: 'home',
            component: Home,
        },
        {
            path: '/about',
            name: 'about',
            component: About,
        },
        // 更多的路由...
    ],
});
