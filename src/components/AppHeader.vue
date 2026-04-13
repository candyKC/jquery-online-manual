<!--
  AppHeader 组件
  顶部导航栏，包含 Logo、搜索框和版本信息
-->
<template>
  <header class="app-header">
    <!-- 左侧 Logo -->
    <div class="app-header__left">
      <router-link to="/" class="app-header__logo">
        <img
          src="/jquery.svg"
          alt="jQuery"
          class="app-header__logo-icon"
        />
        <div class="app-header__logo-text">
          <span class="app-header__logo-title">jQuery API</span>
          <span class="app-header__logo-subtitle">中文手册</span>
        </div>
      </router-link>
    </div>

    <!-- 中间搜索框 -->
    <div class="app-header__center">
      <el-input
        v-model="searchKeyword"
        placeholder="搜索 jQuery API..."
        :prefix-icon="Search"
        clearable
        size="large"
        @keyup.enter="handleSearch"
        @clear="handleClear"
      />
    </div>

    <!-- 右侧信息 -->
    <div class="app-header__right">
      <el-tag type="info" size="small">v3.x</el-tag>
      <a
        href="https://jquery.com"
        target="_blank"
        rel="noopener noreferrer"
      >
        <el-button text>
          官方网站
          <el-icon><Link /></el-icon>
        </el-button>
      </a>
    </div>
  </header>
</template>

<script setup lang="ts">
/**
 * AppHeader 组件
 * 提供顶部导航栏功能，包括搜索、Logo 和快捷链接
 */
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { Search, Link } from '@element-plus/icons-vue';

/** 路由实例 */
const router = useRouter();

/** 搜索关键词 */
const searchKeyword = ref('');

/**
 * 处理搜索事件
 * 跳转到搜索结果页面
 */
const handleSearch = () => {
  const keyword = searchKeyword.value.trim();
  if (keyword) {
    router.push({
      name: 'Search',
      query: { q: keyword },
    });
  }
};

/**
 * 清空搜索
 */
const handleClear = () => {
  searchKeyword.value = '';
  router.push('/');
};
</script>
