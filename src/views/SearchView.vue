<!--
  SearchView 搜索视图
  展示 API 搜索结果
-->
<template>
  <div class="content-container">
    <!-- 搜索标题 -->
    <div class="page-header">
      <h1 class="page-header__title">
        搜索结果: "{{ keyword }}"
      </h1>
      <p class="page-header__desc">
        共找到 {{ results.length }} 个相关 API
      </p>
    </div>

    <!-- 搜索结果列表 -->
    <SearchResult :keyword="keyword" :items="results" />
  </div>
</template>

<script setup lang="ts">
/**
 * SearchView 搜索视图
 * 显示 API 搜索结果
 */
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { searchApi } from '@/data';
import SearchResult from '@/components/SearchResult.vue';

/** 路由实例 */
const route = useRoute();

/** 搜索关键词 */
const keyword = computed(() => (route.query.q as string) || '');

/** 搜索结果 */
const results = computed(() => {
  const q = keyword.value;
  if (!q.trim()) return [];
  return searchApi(q);
});
</script>
