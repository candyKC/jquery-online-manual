/**
 * 路由配置文件
 * 定义应用所有页面路由
 */
import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';

/**
 * 路由规则定义
 */
const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/HomeView.vue'),
    meta: { title: '首页' },
  },
  {
    path: '/category/:id',
    name: 'Category',
    component: () => import('@/views/CategoryView.vue'),
    meta: { title: '分类' },
    props: true,
  },
  {
    path: '/api/:id',
    name: 'ApiDetail',
    component: () => import('@/views/ApiDetailView.vue'),
    meta: { title: 'API 详情' },
    props: true,
  },
  {
    path: '/search',
    name: 'Search',
    component: () => import('@/views/SearchView.vue'),
    meta: { title: '搜索' },
  },
  {
    // 404 页面
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    redirect: '/',
  },
];

/**
 * 创建路由实例
 */
const router = createRouter({
  history: createWebHistory(),
  routes,
  // 滚动到顶部
  scrollBehavior(_to, _from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    }
    return { top: 0 };
  },
});

/**
 * 路由守卫 - 更新页面标题
 */
router.beforeEach((to, _from, next) => {
  const baseTitle = 'jQuery API 中文手册';
  if (to.meta.title) {
    document.title = `${to.meta.title} - ${baseTitle}`;
  } else {
    document.title = baseTitle;
  }
  next();
});

export default router;
