<!--
  CategoryView 分类视图
  展示某个分类下的所有 API 列表
-->
<template>
  <div class="content-container">
    <!-- 分类头部 -->
    <div v-if="category" class="category-page__header">
      <h1 class="category-page__title">{{ category.title }}</h1>
      <p v-if="category.description" class="category-page__desc">
        {{ category.description }}
      </p>
    </div>

    <!-- 子分类列表 -->
    <div v-if="subCategories.length > 0" class="category-page">
      <div
        v-for="sub in subCategories"
        :key="sub.id"
        class="category-page__section"
      >
        <h2 class="category-page__section-title">{{ sub.title }}</h2>
        <div class="category-page__list">
          <router-link
            v-for="item in getApiBySubCategory(sub.id)"
            :key="item.id"
            :to="{ name: 'ApiDetail', params: { id: item.id } }"
            class="category-page__item"
          >
            <span class="category-page__item-name">{{ item.name }}</span>
            <span class="category-page__item-version">
              {{ item.version }}
              <span v-if="item.deprecated" style="color: var(--color-danger);"> [废弃]</span>
            </span>
          </router-link>
        </div>
      </div>
    </div>

    <!-- 没有子分类时直接显示 API 列表 -->
    <div v-else-if="directApiItems.length > 0" class="category-page">
      <div class="category-page__section">
        <h2 class="category-page__section-title">全部 API</h2>
        <div class="category-page__list">
          <router-link
            v-for="item in directApiItems"
            :key="item.id"
            :to="{ name: 'ApiDetail', params: { id: item.id } }"
            class="category-page__item"
          >
            <span class="category-page__item-name">{{ item.name }}</span>
            <span class="category-page__item-version">
              {{ item.version }}
              <span v-if="item.deprecated" style="color: var(--color-danger);"> [废弃]</span>
            </span>
          </router-link>
        </div>
      </div>
    </div>

    <!-- 分类不存在 -->
    <el-empty v-else description="分类不存在" />
  </div>
</template>

<script setup lang="ts">
/**
 * CategoryView 分类视图
 * 显示指定分类下的所有 API 方法
 */
import { computed } from 'vue';
import { getCategoryById, getSubCategories, getApiByParentCategory, getApiByCategory } from '@/data';

/** 组件属性 - 分类 ID */
const props = defineProps<{
  id: string;
}>();

/** 当前分类 */
const category = computed(() => getCategoryById(props.id));

/** 子分类列表 */
const subCategories = computed(() => {
  return getSubCategories(props.id).sort((a, b) => (a.sort || 0) - (b.sort || 0));
});

/** 直接属于该分类的 API（没有子分类时使用） */
const directApiItems = computed(() => {
  return getApiByCategory(props.id);
});

/**
 * 获取子分类下的 API 列表
 */
const getApiBySubCategory = (subCategoryId: string) => {
  return getApiByParentCategory(subCategoryId);
};
</script>
