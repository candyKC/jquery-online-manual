<!--
  SearchResult 组件
  搜索结果展示组件
-->
<template>
  <div class="search-results">
    <!-- 有结果时 -->
    <div v-if="items.length > 0" class="search-results__list">
      <router-link
        v-for="item in items"
        :key="item.id"
        :to="{ name: 'ApiDetail', params: { id: item.id } }"
        class="search-results__item"
      >
        <div class="search-results__item-name">{{ item.name }}</div>
        <div class="search-results__item-desc">{{ item.description }}</div>
        <div class="search-results__item-category">
          {{ getCategoryName(item.categoryId) }}
          <span v-if="item.deprecated" style="color: var(--color-danger); margin-left: 8px;">
            [已废弃]
          </span>
          <span v-if="item.version" style="margin-left: 8px;">
            v{{ item.version }}
          </span>
        </div>
      </router-link>
    </div>

    <!-- 无结果时 -->
    <div v-else class="search-results__empty">
      <div class="search-results__empty-icon">🔍</div>
      <div class="search-results__empty-text">
        没有找到 "<strong>{{ keyword }}</strong>" 相关的 API
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * SearchResult 组件
 * 展示搜索结果列表
 */
import type { ApiItem } from '@/types';
import { getCategoryById } from '@/data';

/** 组件属性 */
const props = defineProps<{
  /** 搜索关键词 */
  keyword: string;
  /** 搜索结果列表 */
  items: ApiItem[];
}>();

/**
 * 获取分类名称
 */
const getCategoryName = (categoryId: string): string => {
  const category = getCategoryById(categoryId);
  return category?.title || categoryId;
};
</script>
