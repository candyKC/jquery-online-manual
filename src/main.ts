/**
 * 应用入口文件
 * 初始化 Vue 应用并配置插件
 */

import { createApp } from 'vue';

// 导入 Element Plus UI 库
import ElementPlus from 'element-plus';
import * as ElementPlusIconsVue from '@element-plus/icons-vue';
import 'element-plus/dist/index.css';

// 导入路由
import router from '@/router';

// 导入根组件
import App from './App.vue';

// 导入全局样式
import '@/styles/index.scss';

/**
 * 创建 Vue 应用实例
 */
const app = createApp(App);

/**
 * 注册所有 Element Plus 图标
 */
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component);
}

/**
 * 使用插件
 */
app.use(ElementPlus);
app.use(router);

/**
 * 挂载应用到 DOM
 */
app.mount('#app');
