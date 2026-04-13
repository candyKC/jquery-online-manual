/**
 * 数据索引文件
 * 集中导出所有 API 数据
 */

// 导入各模块 API 数据
import { coreApiItems } from './api-core';
import { selectorApiItems } from './api-selectors';
import { attributesApiItems } from './api-attributes';
import { cssApiItems } from './api-css';
import { domApiItems } from './api-dom';
import { traversingApiItems } from './api-traversing';
import { eventsApiItems } from './api-events';
import { effectsApiItems } from './api-effects';
import { ajaxApiItems } from './api-ajax';
import { utilitiesApiItems } from './api-utilities';
import { eventObjectApiItems, deferredApiItems, callbacksApiItems } from './api-other';

// 导出分类数据
export * from './categories';

// 合并所有 API 数据
export const allApiItems = [
  ...coreApiItems,
  ...selectorApiItems,
  ...attributesApiItems,
  ...cssApiItems,
  ...domApiItems,
  ...traversingApiItems,
  ...eventsApiItems,
  ...effectsApiItems,
  ...ajaxApiItems,
  ...utilitiesApiItems,
  ...eventObjectApiItems,
  ...deferredApiItems,
  ...callbacksApiItems,
];

// 按分类获取 API
export const getApiByCategory = (categoryId: string) => {
  return allApiItems.filter(item => item.categoryId === categoryId);
};

// 按父分类获取 API
export const getApiByParentCategory = (parentCategoryId: string) => {
  return allApiItems.filter(item => item.parentCategoryId === parentCategoryId);
};

// 根据 ID 获取 API
export const getApiById = (id: string) => {
  return allApiItems.find(item => item.id === id);
};

// 根据名称获取 API
export const getApiByName = (name: string) => {
  return allApiItems.find(item => item.name === name || item.title === name);
};

// 搜索 API
export const searchApi = (keyword: string) => {
  const lowerKeyword = keyword.toLowerCase();
  return allApiItems.filter(item =>
    item.name.toLowerCase().includes(lowerKeyword) ||
    item.title.toLowerCase().includes(lowerKeyword) ||
    item.description.toLowerCase().includes(lowerKeyword)
  );
};

// 导出各模块数据
export {
  coreApiItems,
  selectorApiItems,
  attributesApiItems,
  cssApiItems,
  domApiItems,
  traversingApiItems,
  eventsApiItems,
  effectsApiItems,
  ajaxApiItems,
  utilitiesApiItems,
  eventObjectApiItems,
  deferredApiItems,
  callbacksApiItems,
};
