<!--
  App 根组件
  应用的整体布局结构
-->
<template>
  <div class="app-layout">
    <!-- 顶部导航栏 -->
    <AppHeader />

    <!-- 主内容区 -->
    <div class="app-main">
      <!-- 左侧侧边栏 -->
      <AppSidebar />

      <!-- 右侧内容区 -->
      <main class="app-content">
        <router-view v-slot="{ Component }">
          <keep-alive>
            <component :is="Component" />
          </keep-alive>
        </router-view>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * App 根组件
 * 负责整体布局和子组件组合
 */
import AppHeader from '@/components/AppHeader.vue';
import AppSidebar from '@/components/AppSidebar.vue';
</script>
