<!--
  HomeView 首页视图
  使用瀑布流布局展示所有 jQuery API 分类
-->
<template>
  <div class="content-container">
    <div class="api-waterfall-page">
      

      <!-- 瀑布流容器 -->
      <div class="waterfall">
        <div v-for="cat in filteredCategories" :key="cat.id" class="waterfall-card">
          <!-- 卡片头 -->
          <div class="waterfall-card__header">
            <el-icon class="waterfall-card__icon"><component :is="getIcon(cat.id)" /></el-icon>
            <span class="waterfall-card__name">{{ cat.title }}</span>
            <el-tag size="small" round type="info">{{ getCategoryCount(cat.id) }}</el-tag>
          </div>

          <!-- 卡片内容 -->
          <div class="waterfall-card__body">
            <template v-for="sub in getSubCategories(cat.id)" :key="sub.id">
              <div class="waterfall-card__group-title">{{ sub.title }}</div>
              <div class="waterfall-card__items">
                <router-link
                  v-for="api in getApiByParentCategory(sub.id)"
                  :key="api.id"
                  :to="{ name: 'ApiDetail', params: { id: api.id } }"
                  class="waterfall-tag"
                  :title="api.description"
                >
                  {{ api.name }}
                  <span v-if="api.deprecated" class="tag-deprecated">废弃</span>
                </router-link>
              </div>
            </template>

            <!-- 直接属于分类的 API -->
            <template v-if="getDirectApis(cat.id).length > 0">
              <div class="waterfall-card__items waterfall-card__items--direct">
                <router-link
                  v-for="api in getDirectApis(cat.id)"
                  :key="api.id"
                  :to="{ name: 'ApiDetail', params: { id: api.id } }"
                  class="waterfall-tag"
                  :title="api.description"
                >
                  {{ api.name }}
                </router-link>
              </div>
            </template>
          </div>

          <!-- 卡片底部 -->
          <div class="waterfall-card__footer">
            <router-link :to="{ name: 'Category', params: { id: cat.id } }">
              查看全部 →
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Search, Monitor, Document, Brush, Connection, FolderOpened, Filter, Bell, MagicStick, Upload, Tools, Box, Timer, Link } from '@element-plus/icons-vue'
import { mainCategories, allApiItems, getSubCategories, getApiByParentCategory } from '@/data'

const searchKeyword = ref('')

/** 分类图标映射 */
const iconMap: Record<string, any> = {
  core: Monitor, attributes: Document, css: Brush, selectors: Connection,
  dom: FolderOpened, traversing: Filter, events: Bell, effects: MagicStick,
  ajax: Upload, utilities: Tools, 'event-object': Box, deferred: Timer, callbacks: Link,
}

const getIcon = (id: string) => iconMap[id] || Document

/** 排序并过滤分类 */
const filteredCategories = computed(() => {
  const sorted = [...mainCategories].sort((a, b) => (a.sort || 0) - (b.sort || 0))
  const kw = searchKeyword.value.trim().toLowerCase()
  if (!kw) return sorted
  return sorted.filter(cat => {
    if (cat.title.toLowerCase().includes(kw)) return true
    return getCategoryAllApis(cat.id).some(
      api => api.name.toLowerCase().includes(kw) || api.description.toLowerCase().includes(kw)
    )
  })
})

/** 获取分类下所有 API */
const getCategoryAllApis = (categoryId: string) => {
  const subs = getSubCategories(categoryId)
  const apis: typeof allApiItems = []
  subs.forEach(sub => apis.push(...getApiByParentCategory(sub.id)))
  return apis
}

/** 获取分类 API 数量 */
const getCategoryCount = (categoryId: string) => getCategoryAllApis(categoryId).length

/** 获取直接属于分类的 API */
const getDirectApis = (categoryId: string) => {
  return allApiItems.filter(
    api => api.categoryId === categoryId && (!api.parentCategoryId || api.parentCategoryId === categoryId)
  )
}
</script>

<style scoped>
.api-waterfall-page { padding: var(--spacing-lg); }

.waterfall-header {
  text-align: center;
  padding: var(--spacing-xl) 0;
  margin-bottom: var(--spacing-lg);
}
.waterfall-title {
  font-size: 28px; font-weight: 700; color: var(--color-text-primary); margin-bottom: var(--spacing-xs);
}
.waterfall-subtitle { font-size: 14px; color: var(--color-text-secondary); }

.waterfall-toolbar {
  display: flex; align-items: center; gap: var(--spacing-sm);
  margin-bottom: var(--spacing-lg); padding-bottom: var(--spacing-base);
  border-bottom: 1px solid var(--color-border-light);
}
.waterfall-search { max-width: 320px; }

.waterfall {
  column-count: 5;
  column-gap: var(--spacing-base);
}

.waterfall-card {
  break-inside: avoid;
  margin-bottom: var(--spacing-base);
  background: var(--color-bg-container);
  border: 1px solid var(--color-border-light);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
  transition: box-shadow 0.3s, transform 0.3s;
}
.waterfall-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transform: translateY(-2px);
}

.waterfall-card__header {
  display: flex; align-items: center; gap: var(--spacing-sm);
  padding: var(--spacing-sm) var(--spacing-base);
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-light));
  color: #fff;
}
.waterfall-card__icon { font-size: 18px; }
.waterfall-card__name { flex: 1; font-size: 15px; font-weight: 600; }
.waterfall-card__header :deep(.el-tag) {
  background: rgba(255, 255, 255, 0.2); border-color: rgba(255, 255, 255, 0.3); color: #fff;
}

.waterfall-card__body { padding: var(--spacing-sm) var(--spacing-base); }
.waterfall-card__group-title {
  font-size: 12px; font-weight: 600; color: var(--color-text-secondary);
  padding: var(--spacing-xs) 0; margin-top: var(--spacing-xs);
  border-bottom: 1px dashed var(--color-border-light);
}
.waterfall-card__items { display: flex; flex-wrap: wrap; gap: 6px; padding: 6px 0; }
.waterfall-card__items--direct { padding-top: 0; }

.waterfall-tag {
  display: inline-flex; align-items: center; 
  font-size: 13px;
  font-family: 'Cascadia Code', 'Fira Code', monospace;
  background: var(--color-bg-page); border: 1px solid var(--color-border-light);
  border-radius: 4px; color: var(--color-text-primary);
  text-decoration: none; transition: all 0.2s; cursor: pointer;
  width: 100%;
}
.waterfall-tag:hover {
  background: var(--color-primary-bg); border-color: var(--color-primary); color: var(--color-primary);
}
.tag-deprecated {
  font-size: 10px; color: #e6a23c; font-family: system-ui;
  margin-left: 2px;
}

.waterfall-card__footer {
  padding: var(--spacing-xs) var(--spacing-base) var(--spacing-sm);
  border-top: 1px solid var(--color-border-light);
}
.waterfall-card__footer a {
  font-size: 12px; color: var(--color-primary); text-decoration: none;
  display: flex; align-items: center; justify-content: flex-end; gap: 2px;
  transition: color 0.2s;
}
.waterfall-card__footer a:hover { color: var(--color-primary-light); }
</style>
