<!--
  AppSidebar 组件
  左侧导航栏，展示 jQuery API 分类目录树
-->
<template>
  <aside class="app-sidebar">
    <!-- 遍历主分类 -->
    <div
      v-for="category in sortedCategories"
      :key="category.id"
      class="app-sidebar__group"
    >
      <!-- 分类标题 -->
      <div
        class="app-sidebar__group-title"
        @click="toggleGroup(category.id)"
      >
        <span>{{ category.title }}</span>
        <el-icon
          class="app-sidebar__group-arrow"
          :class="{ 'app-sidebar__group-arrow--expanded': isGroupExpanded(category.id) }"
        >
          <ArrowRight />
        </el-icon>
      </div>

      <!-- 分类内容 -->
      <div
        v-show="isGroupExpanded(category.id)"
        class="app-sidebar__items"
      >
        <!-- 子分类 -->
        <template v-if="getSubCategories(category.id).length > 0">
          <div
            v-for="sub in getSubCategories(category.id)"
            :key="sub.id"
            class="app-sidebar__sub-group"
          >
            <div
              class="app-sidebar__sub-group-title"
              @click="toggleGroup(sub.id)"
            >
              <span>{{ sub.title }}</span>
              <el-icon
                class="app-sidebar__group-arrow"
                :class="{ 'app-sidebar__group-arrow--expanded': isGroupExpanded(sub.id) }"
              >
                <ArrowRight />
              </el-icon>
            </div>

            <!-- 子分类下的 API 项目 -->
            <div
              v-show="isGroupExpanded(sub.id)"
              class="app-sidebar__items"
            >
              <router-link
                v-for="item in getApiBySubCategory(sub.id)"
                :key="item.id"
                :to="{ name: 'ApiDetail', params: { id: item.id } }"
                class="app-sidebar__item"
                :class="{ 'app-sidebar__item--deprecated': item.deprecated }"
              >
                {{ item.name }}
              </router-link>
            </div>
          </div>
        </template>

        <!-- 没有子分类时，直接显示 API 项目 -->
        <template v-else>
          <router-link
            v-for="item in getApiByCategory(category.id)"
            :key="item.id"
            :to="{ name: 'ApiDetail', params: { id: item.id } }"
            class="app-sidebar__item"
            :class="{ 'app-sidebar__item--deprecated': item.deprecated }"
          >
            {{ item.name }}
          </router-link>
        </template>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
/**
 * AppSidebar 组件
 * 显示 jQuery API 的分类导航树，支持展开/收起功能
 */
import { onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import { ArrowRight } from '@element-plus/icons-vue';
import { mainCategories, getSubCategories, getApiByParentCategory, getApiByCategory, allApiItems } from '@/data';
import { useSidebar } from '@/composables';

/** 当前路由 */
const route = useRoute();

/** 侧边栏状态管理 */
const { expandedGroups, toggleGroup, isGroupExpanded, expandGroup } = useSidebar();

/** 排序后的分类 */
const sortedCategories = [...mainCategories].sort((a, b) => (a.sort || 0) - (b.sort || 0));

/**
 * 获取指定主分类的子分类
 * @param parentId 主分类 ID
 */
const getSubCategoriesFn = (parentId: string) => {
  return getSubCategories(parentId).sort((a, b) => (a.sort || 0) - (b.sort || 0));
};

/**
 * 获取子分类下的 API 列表
 * @param subCategoryId 子分类 ID
 */
const getApiBySubCategory = (subCategoryId: string) => {
  return getApiByParentCategory(subCategoryId);
};

/**
 * 根据路由自动展开对应分类
 */
const autoExpandByRoute = () => {
  const apiId = route.params.id as string;
  if (!apiId) return;

  const api = allApiItems.find(item => item.id === apiId);
  if (!api) return;

  // 展开主分类
  if (api.categoryId) {
    expandGroup(api.categoryId);
  }
  // 展开子分类
  if (api.parentCategoryId) {
    expandGroup(api.parentCategoryId);
  }
};

// 初始化时展开默认分类
onMounted(() => {
  // 默认展开核心分类
  expandGroup('core');
  // 根据路由展开对应分类
  autoExpandByRoute();
});

// 路由变化时自动展开对应分类
watch(() => route.params.id, () => {
  autoExpandByRoute();
});
</script>
