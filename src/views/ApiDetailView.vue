<!--
  ApiDetailView API 详情视图
  展示单个 jQuery API 的详细文档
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
          <span v-if="api.returnValue" class="api-detail__tag api-detail__tag--version">
            返回: {{ api.returnValue }}
          </span>
          <span v-if="api.deprecated" class="api-detail__tag api-detail__tag--deprecated">
            ⚠ 已废弃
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
        <div class="api-detail__syntax">{{ api.syntax }}</div>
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
                <span v-if="param.optional" class="param-optional">（可选）</span>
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
          <span class="return-label">返回值: </span>
          <span class="return-type">{{ api.returnValue }}</span>
        </div>
      </div>

      <!-- 示例 -->
      <div v-if="api.examples && api.examples.length > 0" class="api-detail__section">
        <h2 class="api-detail__section-title">示例</h2>
        <div class="api-detail__examples">
          <div v-for="(example, index) in api.examples" :key="index" class="api-detail__example">
            <div class="api-detail__example-title">{{ example.title }}</div>
            <div v-if="example.description" class="api-detail__example-desc">
              {{ example.description }}
            </div>
            <CodeBlock :code="example.code" language="javascript" />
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
/**
 * ApiDetailView API 详情视图
 * 展示 jQuery API 的完整文档信息
 */
import { computed } from 'vue';
import { getApiById } from '@/data';
import CodeBlock from '@/components/CodeBlock.vue';

/** 组件属性 - API ID */
const props = defineProps<{
  id: string;
}>();

/** 当前 API 数据 */
const api = computed(() => getApiById(props.id));
</script>
