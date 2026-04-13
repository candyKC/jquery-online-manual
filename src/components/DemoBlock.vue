<!--
  DemoBlock 演示+代码组件
  在 iframe 沙箱中运行 jQuery 代码，支持演示和代码切换
-->
<template>
  <div class="demo-block">
    <!-- 演示区域 -->
    <div class="demo-block__demo">
      <div class="demo-block__demo-label">
        <el-icon><VideoPlay /></el-icon>
        演示效果
      </div>
      <iframe
        ref="iframeRef"
        :srcdoc="iframeSrc"
        class="demo-block__iframe"
        sandbox="allow-scripts"
        @load="onIframeLoad"
      ></iframe>
    </div>

    <!-- 代码区域 -->
    <div class="demo-block__code">
      <div class="demo-block__code-label">
        <el-icon><Document /></el-icon>
        源代码
      </div>
      <!-- Tab 切换 -->
      <div v-if="tabs.length > 1" class="demo-block__tabs">
        <div
          v-for="tab in tabs"
          :key="tab.name"
          class="demo-block__tab"
          :class="{ 'is-active': activeTab === tab.name }"
          @click="activeTab = tab.name"
        >{{ tab.label }}</div>
      </div>
      <!-- 代码内容 -->
      <CodeBlock :code="activeCode" :language="activeLang" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { VideoPlay, Document } from '@element-plus/icons-vue'
import CodeBlock from '@/components/CodeBlock.vue'

const props = defineProps<{
  html?: string
  css?: string
  code: string
}>()

const iframeRef = ref<HTMLIFrameElement>()
const activeTab = ref('javascript')

/** 标签页配置 */
const tabs = computed(() => {
  const list = []
  if (props.html) list.push({ name: 'html', label: 'HTML', lang: 'html' })
  if (props.css) list.push({ name: 'css', label: 'CSS', lang: 'css' })
  list.push({ name: 'javascript', label: 'JavaScript', lang: 'javascript' })
  return list
})

/** 当前激活的代码内容 */
const activeCode = computed(() => {
  if (activeTab.value === 'html') return props.html || ''
  if (activeTab.value === 'css') return props.css || ''
  return props.code
})

/** 当前代码语言 */
const activeLang = computed(() => {
  const tab = tabs.value.find(t => t.name === activeTab.value)
  return tab?.lang || 'javascript'
})

/** iframe 完整 HTML 内容 */
const iframeSrc = computed(() => {
  return `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<script src="https://cdn.bootcdn.net/ajax/libs/jquery/3.6.0/jquery.min.js"><\/script>
<style>
  body { margin: 0; padding: 16px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 14px; color: #333; box-sizing: border-box; }
  * { box-sizing: border-box; }
  ${props.css || ''}
</style>
</head>
<body>
  ${props.html || '<div style="text-align:center;padding:20px;color:#999;">此演示无 HTML 内容</div>'}
  <script>
    // 需要等待 iframe 加载完成后执行
    $(document).ready(function() {
      try { ${props.code} } catch(e) { document.body.innerHTML += '<div style="color:red;padding:10px;margin-top:10px;">错误: ' + e.message + '</div>'; }
    });
  <\/script>
</body>
</html>`
})

function onIframeLoad() {
  // iframe 加载完成后自动执行代码
}
</script>

<style scoped>
.demo-block {
  border: 1px solid var(--color-border-light);
  border-radius: var(--radius-lg);
  overflow: hidden;
  margin-bottom: var(--spacing-base);
}

.demo-block__demo {
  border-bottom: 1px solid var(--color-border-light);
}

.demo-block__demo-label,
.demo-block__code-label {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: var(--color-text-tertiary);
  background: var(--color-bg-page);
  border-bottom: 1px solid var(--color-border-light);
}

.demo-block__iframe {
  width: 100%;
  height: 200px;
  border: none;
  background: #fff;
}

.demo-block__code {
  position: relative;
}

.demo-block__tabs {
  display: flex;
  border-bottom: 1px solid var(--color-border-light);
  padding: 0 16px;
}

.demo-block__tab {
  padding: 8px 16px;
  font-size: 13px;
  cursor: pointer;
  border-bottom: 2px solid transparent;
  color: var(--color-text-secondary);
  transition: all 0.2s;
}

.demo-block__tab:hover {
  color: var(--color-text-primary);
}

.demo-block__tab.is-active {
  color: var(--color-primary);
  border-bottom-color: var(--color-primary);
  font-weight: 500;
}
</style>
