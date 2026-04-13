/**
 * 分类数据文件
 * 定义所有 jQuery API 的分类结构
 */
import type { Category } from '@/types';

/**
 * 主分类列表
 */
export const mainCategories: Category[] = [
  {
    id: 'core',
    name: 'core',
    title: '核心',
    description: 'jQuery 核心函数和基础功能',
    sort: 1,
  },
  {
    id: 'attributes',
    name: 'attributes',
    title: '属性',
    description: 'HTML 属性、CSS 类和内容操作',
    sort: 2,
  },
  {
    id: 'css',
    name: 'css',
    title: 'CSS',
    description: 'CSS 样式、位置和尺寸操作',
    sort: 3,
  },
  {
    id: 'selectors',
    name: 'selectors',
    title: '选择器',
    description: 'jQuery 选择器大全',
    sort: 4,
  },
  {
    id: 'dom',
    name: 'dom',
    title: '文档处理',
    description: 'DOM 元素的增删改查',
    sort: 5,
  },
  {
    id: 'traversing',
    name: 'traversing',
    title: '筛选',
    description: 'DOM 遍历和筛选方法',
    sort: 6,
  },
  {
    id: 'events',
    name: 'events',
    title: '事件',
    description: '事件绑定、委派和触发',
    sort: 7,
  },
  {
    id: 'effects',
    name: 'effects',
    title: '效果',
    description: '动画和特效方法',
    sort: 8,
  },
  {
    id: 'ajax',
    name: 'ajax',
    title: 'Ajax',
    description: '异步请求和数据交互',
    sort: 9,
  },
  {
    id: 'utilities',
    name: 'utilities',
    title: '工具',
    description: '工具函数和辅助方法',
    sort: 10,
  },
  {
    id: 'event-object',
    name: 'event-object',
    title: '事件对象',
    description: '事件对象的属性和方法',
    sort: 11,
  },
  {
    id: 'deferred',
    name: 'deferred',
    title: '延迟对象',
    description: 'Deferred 和 Promise 操作',
    sort: 12,
  },
  {
    id: 'callbacks',
    name: 'callbacks',
    title: '回调函数',
    description: '回调函数列表管理',
    sort: 13,
  },
];

/**
 * 选择器子分类
 */
export const selectorSubCategories: Category[] = [
  { id: 'selectors-basic', name: 'basic', title: '基本', parentId: 'selectors', sort: 1 },
  { id: 'selectors-hierarchy', name: 'hierarchy', title: '层级', parentId: 'selectors', sort: 2 },
  { id: 'selectors-basic-filter', name: 'basic-filter', title: '基本筛选', parentId: 'selectors', sort: 3 },
  { id: 'selectors-content', name: 'content', title: '内容', parentId: 'selectors', sort: 4 },
  { id: 'selectors-visibility', name: 'visibility', title: '可见性', parentId: 'selectors', sort: 5 },
  { id: 'selectors-attribute', name: 'attribute', title: '属性', parentId: 'selectors', sort: 6 },
  { id: 'selectors-child', name: 'child', title: '子元素', parentId: 'selectors', sort: 7 },
  { id: 'selectors-form', name: 'form', title: '表单', parentId: 'selectors', sort: 8 },
  { id: 'selectors-form-object', name: 'form-object', title: '表单对象属性', parentId: 'selectors', sort: 9 },
];

/**
 * 核心子分类
 */
export const coreSubCategories: Category[] = [
  { id: 'core-function', name: 'function', title: 'jQuery 核心函数', parentId: 'core', sort: 1 },
  { id: 'core-access', name: 'access', title: 'jQuery 对象访问', parentId: 'core', sort: 2 },
  { id: 'core-data', name: 'data', title: '数据缓存', parentId: 'core', sort: 3 },
  { id: 'core-queue', name: 'queue', title: '队列控制', parentId: 'core', sort: 4 },
  { id: 'core-plugin', name: 'plugin', title: '插件机制', parentId: 'core', sort: 5 },
  { id: 'core-conflict', name: 'conflict', title: '多库共存', parentId: 'core', sort: 6 },
];

/**
 * 属性子分类
 */
export const attributesSubCategories: Category[] = [
  { id: 'attr-attributes', name: 'attributes', title: '属性', parentId: 'attributes', sort: 1 },
  { id: 'attr-class', name: 'class', title: 'CSS 类', parentId: 'attributes', sort: 2 },
  { id: 'attr-content', name: 'content', title: 'HTML代码/文本/值', parentId: 'attributes', sort: 3 },
];

/**
 * CSS 子分类
 */
export const cssSubCategories: Category[] = [
  { id: 'css-style', name: 'style', title: 'CSS', parentId: 'css', sort: 1 },
  { id: 'css-position', name: 'position', title: '位置', parentId: 'css', sort: 2 },
  { id: 'css-dimension', name: 'dimension', title: '尺寸', parentId: 'css', sort: 3 },
];

/**
 * 文档处理子分类
 */
export const domSubCategories: Category[] = [
  { id: 'dom-internal', name: 'internal', title: '内部插入', parentId: 'dom', sort: 1 },
  { id: 'dom-external', name: 'external', title: '外部插入', parentId: 'dom', sort: 2 },
  { id: 'dom-wrapping', name: 'wrapping', title: '包裹', parentId: 'dom', sort: 3 },
  { id: 'dom-replacement', name: 'replacement', title: '替换', parentId: 'dom', sort: 4 },
  { id: 'dom-removal', name: 'removal', title: '删除', parentId: 'dom', sort: 5 },
  { id: 'dom-copying', name: 'copying', title: '复制', parentId: 'dom', sort: 6 },
];

/**
 * 筛选子分类
 */
export const traversingSubCategories: Category[] = [
  { id: 'traversing-filtering', name: 'filtering', title: '过滤', parentId: 'traversing', sort: 1 },
  { id: 'traversing-finding', name: 'finding', title: '查找', parentId: 'traversing', sort: 2 },
  { id: 'traversing-traversal', name: 'traversal', title: '串联', parentId: 'traversing', sort: 3 },
];

/**
 * 事件子分类
 */
export const eventsSubCategories: Category[] = [
  { id: 'events-ready', name: 'ready', title: '页面载入', parentId: 'events', sort: 1 },
  { id: 'events-handling', name: 'handling', title: '事件处理', parentId: 'events', sort: 2 },
  { id: 'events-delegate', name: 'delegate', title: '事件委派', parentId: 'events', sort: 3 },
  { id: 'events-toggle', name: 'toggle', title: '事件切换', parentId: 'events', sort: 4 },
  { id: 'events-mouse', name: 'mouse', title: '鼠标事件', parentId: 'events', sort: 5 },
  { id: 'events-keyboard', name: 'keyboard', title: '键盘事件', parentId: 'events', sort: 6 },
  { id: 'events-form', name: 'form', title: '表单事件', parentId: 'events', sort: 7 },
  { id: 'events-window', name: 'window', title: '窗口事件', parentId: 'events', sort: 8 },
];

/**
 * 效果子分类
 */
export const effectsSubCategories: Category[] = [
  { id: 'effects-basic', name: 'basic', title: '基本', parentId: 'effects', sort: 1 },
  { id: 'effects-sliding', name: 'sliding', title: '滑动', parentId: 'effects', sort: 2 },
  { id: 'effects-fading', name: 'fading', title: '淡入淡出', parentId: 'effects', sort: 3 },
  { id: 'effects-custom', name: 'custom', title: '自定义', parentId: 'effects', sort: 4 },
  { id: 'effects-settings', name: 'settings', title: '设置', parentId: 'effects', sort: 5 },
];

/**
 * Ajax 子分类
 */
export const ajaxSubCategories: Category[] = [
  { id: 'ajax-request', name: 'request', title: 'Ajax 请求', parentId: 'ajax', sort: 1 },
  { id: 'ajax-events', name: 'events', title: 'Ajax 事件', parentId: 'ajax', sort: 2 },
  { id: 'ajax-other', name: 'other', title: '其它', parentId: 'ajax', sort: 3 },
];

/**
 * 工具子分类
 */
export const utilitiesSubCategories: Category[] = [
  { id: 'utilities-browser', name: 'browser', title: '浏览器及特性检测', parentId: 'utilities', sort: 1 },
  { id: 'utilities-array', name: 'array', title: '数组和对象操作', parentId: 'utilities', sort: 2 },
  { id: 'utilities-function', name: 'function', title: '函数操作', parentId: 'utilities', sort: 3 },
  { id: 'utilities-test', name: 'test', title: '测试操作', parentId: 'utilities', sort: 4 },
  { id: 'utilities-string', name: 'string', title: '字符串操作', parentId: 'utilities', sort: 5 },
  { id: 'utilities-url', name: 'url', title: 'URL', parentId: 'utilities', sort: 6 },
  { id: 'utilities-plugin', name: 'plugin', title: '插件编写', parentId: 'utilities', sort: 7 },
];

/**
 * 获取所有分类（包括子分类）
 */
export const getAllCategories = (): Category[] => {
  return [
    ...mainCategories,
    ...selectorSubCategories,
    ...coreSubCategories,
    ...attributesSubCategories,
    ...cssSubCategories,
    ...domSubCategories,
    ...traversingSubCategories,
    ...eventsSubCategories,
    ...effectsSubCategories,
    ...ajaxSubCategories,
    ...utilitiesSubCategories,
  ];
};

/**
 * 根据 ID 获取分类
 */
export const getCategoryById = (id: string): Category | undefined => {
  return getAllCategories().find(cat => cat.id === id);
};

/**
 * 获取子分类
 */
export const getSubCategories = (parentId: string): Category[] => {
  return getAllCategories()
    .filter(cat => cat.parentId === parentId)
    .sort((a, b) => (a.sort || 0) - (b.sort || 0));
};
