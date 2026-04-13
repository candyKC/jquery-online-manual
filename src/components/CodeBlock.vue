<!--
  CodeBlock 组件
  代码展示组件，支持语法高亮和复制功能
-->
<template>
  <div class="code-block">
    <!-- 代码头部 -->
    <div v-if="showHeader" class="code-block__header">
      <span class="code-block__lang">{{ language }}</span>
      <button
        class="code-block__copy"
        @click="handleCopy"
      >
        <el-icon :size="14">
          <component :is="copied ? 'Check' : 'CopyDocument'" />
        </el-icon>
        {{ copied ? '已复制' : '复制' }}
      </button>
    </div>

    <!-- 代码内容 -->
    <pre class="code-block__content"><code v-html="highlightedCode"></code></pre>
  </div>
</template>

<script setup lang="ts">
/**
 * CodeBlock 组件
 * 提供代码展示功能，支持语法高亮和一键复制
 */
import { ref, computed } from 'vue';
import { ElMessage } from 'element-plus';
import { CopyDocument, Check } from '@element-plus/icons-vue';
import { copyToClipboard, highlightJQuery } from '@/utils';

/** 组件属性 */
const props = withDefaults(defineProps<{
  /** 代码内容 */
  code: string;
  /** 编程语言 */
  language?: string;
  /** 是否显示头部 */
  showHeader?: boolean;
}>(), {
  language: 'javascript',
  showHeader: true,
});

/** 是否已复制 */
const copied = ref(false);

/**
 * 高亮后的代码
 */
const highlightedCode = computed(() => {
  return highlightJQuery(props.code);
});

/**
 * 复制代码到剪贴板
 */
const handleCopy = async () => {
  const success = await copyToClipboard(props.code);
  if (success) {
    copied.value = true;
    ElMessage.success('代码已复制到剪贴板');
    setTimeout(() => {
      copied.value = false;
    }, 2000);
  } else {
    ElMessage.error('复制失败，请手动复制');
  }
};
</script>
