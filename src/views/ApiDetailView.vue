<!--
  ApiDetailView API 详情视图
  展示单个 jQuery API 的详细文档，包含演示和代码
-->
<template>
  <div class="content-container">
    <!-- API 信息存在 -->
    <div v-if="api" class="api-detail">
      <!-- 头部信息 -->
      <div class="api-detail__header">
        <h1 class="api-detail__title">{{ api.title }}</h1>
        <div class="api-detail__meta">
          <span v-if="api.version" class="api-detail__tag api-detail__tag--version">
            版本: {{ api.version }}
          </span>
          <span v-if="api.returnValue" class="api-detail__tag api-detail__tag--return">
            返回: {{ api.returnValue }}
          </span>
          <span v-if="api.deprecated" class="api-detail__tag api-detail__tag--deprecated">
            已废弃
          </span>
        </div>
      </div>

      <!-- 废弃提示 -->
      <div v-if="api.deprecated" class="deprecated-notice">
        <div class="deprecated-notice__title">⚠ 此 API 已废弃</div>
        <div v-if="api.deprecatedNote">{{ api.deprecatedNote }}</div>
      </div>

      <!-- 描述 -->
      <div class="api-detail__desc">{{ api.description }}</div>

      <!-- 语法 -->
      <div v-if="api.syntax" class="api-detail__section">
        <h2 class="api-detail__section-title">语法</h2>
        <div class="api-detail__syntax">
          <code>{{ api.syntax }}</code>
        </div>
      </div>

      <!-- 参数说明 -->
      <div v-if="api.parameters && api.parameters.length > 0" class="api-detail__section">
        <h2 class="api-detail__section-title">参数说明</h2>
        <table class="api-detail__params-table">
          <thead>
            <tr>
              <th>参数</th>
              <th>类型</th>
              <th>说明</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(param, index) in api.parameters" :key="index">
              <td>
                <span class="param-name">{{ param.name }}</span>
                <span v-if="param.optional" class="param-optional">可选</span>
              </td>
              <td><span class="param-type">{{ param.type }}</span></td>
              <td>{{ param.description }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- 返回值 -->
      <div v-if="api.returnValue" class="api-detail__section">
        <h2 class="api-detail__section-title">返回值</h2>
        <div class="api-detail__return">
          <span class="return-type">{{ api.returnValue }}</span>
        </div>
      </div>

      <!-- 示例 -->
      <div v-if="api.examples && api.examples.length > 0" class="api-detail__section">
        <h2 class="api-detail__section-title">示例</h2>
        <div class="api-detail__examples">
          <div v-for="(example, index) in api.examples" :key="index" class="api-example-card">
            <div class="api-example-card__header">
              <span class="api-example-card__title">{{ example.title }}</span>
              <el-tag v-if="example.showDemo" size="small" type="success">可运行</el-tag>
            </div>
            <div v-if="example.description" class="api-example-card__desc">
              {{ example.description }}
            </div>

            <!-- 演示 + 代码区域（显示演示时） -->
            <DemoBlock
              v-if="example.showDemo"
              :html="example.html"
              :css="example.css"
              :code="example.code"
            />

            <!-- 仅代码区域（不显示演示时） -->
            <div v-else class="api-example-card__code-section">
              <div class="code-block-wrapper">
                <div class="code-block-label">JavaScript</div>
                <CodeBlock :code="example.code" language="javascript" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- API 不存在 -->
    <el-empty v-else description="API 不存在">
      <el-button type="primary" @click="$router.push('/')">返回首页</el-button>
    </el-empty>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { getApiById } from '@/data'
import CodeBlock from '@/components/CodeBlock.vue'
import DemoBlock from '@/components/DemoBlock.vue'

const props = defineProps<{ id: string }>()
const api = computed(() => getApiById(props.id))
</script>

<style scoped>
.api-detail { max-width: 900px; }

.api-detail__header {
  padding-bottom: var(--spacing-base);
  border-bottom: 1px solid var(--color-border-light);
  margin-bottom: var(--spacing-lg);
}

.api-detail__title {
  font-size: 28px;
  font-weight: 700;
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-sm);
}

.api-detail__meta {
  display: flex;
  gap: var(--spacing-sm);
  flex-wrap: wrap;
}

.api-detail__tag {
  display: inline-flex;
  align-items: center;
  padding: 2px 10px;
  border-radius: 4px;
  font-size: 12px;
}

.api-detail__tag--version {
  background: var(--color-primary-bg);
  color: var(--color-primary);
}

.api-detail__tag--return {
  background: #e6f7ff;
  color: #1890ff;
}

.api-detail__tag--deprecated {
  background: #fff2e8;
  color: #fa8c16;
}

.deprecated-notice {
  background: #fff2e8;
  border: 1px solid #ffd8bf;
  border-radius: var(--radius-base);
  padding: var(--spacing-base);
  margin-bottom: var(--spacing-lg);
}

.deprecated-notice__title {
  color: #d46b08;
  font-weight: 600;
  margin-bottom: var(--spacing-xs);
}

.api-detail__desc {
  font-size: 15px;
  line-height: 1.8;
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-lg);
}

.api-detail__section {
  margin-bottom: var(--spacing-xl);
}

.api-detail__section-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--color-text-primary);
  padding-bottom: var(--spacing-xs);
  border-bottom: 2px solid var(--color-primary);
  display: inline-block;
  margin-bottom: var(--spacing-base);
}

.api-detail__syntax {
  background: #f6f8fa;
  border: 1px solid var(--color-border-light);
  border-radius: var(--radius-base);
  padding: var(--spacing-base);
  font-family: var(--font-family-mono);
  font-size: 14px;
}

.api-detail__syntax code {
  color: var(--color-text-primary);
}

.api-detail__params-table {
  width: 100%;
  border-collapse: collapse;
  border: 1px solid var(--color-border-light);
}

.api-detail__params-table th {
  background: var(--color-bg-page);
  padding: var(--spacing-sm) var(--spacing-base);
  text-align: left;
  font-weight: 600;
  border-bottom: 1px solid var(--color-border-light);
}

.api-detail__params-table td {
  padding: var(--spacing-sm) var(--spacing-base);
  border-bottom: 1px solid var(--color-border-light);
}

.param-name {
  font-family: var(--font-family-mono);
  color: var(--color-primary);
  font-weight: 500;
}

.param-optional {
  font-size: 12px;
  color: var(--color-text-tertiary);
  margin-left: var(--spacing-xs);
}

.param-type {
  font-family: var(--font-family-mono);
  color: #d73a49;
  font-size: 13px;
}

.api-detail__return {
  background: var(--color-primary-bg);
  border: 1px solid var(--color-primary-light);
  border-radius: var(--radius-base);
  padding: var(--spacing-base);
}

.return-type {
  font-family: var(--font-family-mono);
  color: var(--color-primary);
  font-weight: 500;
}

.api-detail__examples {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
}

.api-example-card {
  background: var(--color-bg-container);
  border: 1px solid var(--color-border-light);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.api-example-card__header {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-base) var(--spacing-lg);
  background: var(--color-bg-page);
  border-bottom: 1px solid var(--color-border-light);
}

.api-example-card__title {
  font-size: 15px;
  font-weight: 600;
  color: var(--color-text-primary);
}

.api-example-card__desc {
  padding: var(--spacing-base) var(--spacing-lg);
  color: var(--color-text-secondary);
  font-size: 14px;
  border-bottom: 1px solid var(--color-border-light);
}

.api-example-card__demo {
  padding: var(--spacing-base) var(--spacing-lg);
  background: #fafafa;
  border-bottom: 1px solid var(--color-border-light);
}

.api-example-card__demo-label {
  font-size: 12px;
  color: var(--color-text-tertiary);
  margin-bottom: var(--spacing-sm);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.api-example-card__demo-content {
  padding: var(--spacing-base);
  background: #fff;
  border: 1px dashed var(--color-border);
  border-radius: var(--radius-base);
  min-height: 50px;
}

.api-example-card__code-section {
  padding: var(--spacing-base) var(--spacing-lg);
}

.code-block-wrapper {
  margin-bottom: var(--spacing-base);
}

.code-block-wrapper:last-child {
  margin-bottom: 0;
}

.code-block-label {
  font-size: 12px;
  color: var(--color-text-tertiary);
  margin-bottom: var(--spacing-xs);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
</style>
