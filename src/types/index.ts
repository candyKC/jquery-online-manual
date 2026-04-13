/**
 * API 类型定义
 * 定义所有 jQuery API 相关的数据结构
 */

/** API 参数项 */
export interface ApiParameter {
  /** 参数名称 */
  name: string;
  /** 参数类型 */
  type: string;
  /** 参数说明 */
  description: string;
  /** 是否可选 */
  optional?: boolean;
  /** 默认值 */
  defaultValue?: string;
}

/** API 示例项 - 支持演示和代码分离 */
export interface ApiExample {
  /** 示例标题 */
  title: string;
  /** 示例说明 */
  description?: string;
  /** HTML 演示代码（可选） */
  html?: string;
  /** CSS 演示代码（可选） */
  css?: string;
  /** JavaScript/jQuery 代码 */
  code: string;
  /** 是否显示演示区域 */
  showDemo?: boolean;
}

/** API 项 */
export interface ApiItem {
  /** API 唯一标识 */
  id: string;
  /** API 名称（用于显示） */
  name: string;
  /** API 标题（完整名称） */
  title: string;
  /** 所属分类 ID */
  categoryId: string;
  /** 所属父分类 ID */
  parentCategoryId?: string;
  /** API 描述 */
  description: string;
  /** API 语法 */
  syntax: string;
  /** API 参数列表 */
  parameters?: ApiParameter[];
  /** 返回值 */
  returnValue?: string;
  /** API 示例 */
  examples?: ApiExample[];
  /** 支持版本 */
  version: string;
  /** 是否废弃 */
  deprecated?: boolean;
  /** 废弃说明 */
  deprecatedNote?: string;
}

/** 分类项 */
export interface Category {
  /** 分类唯一标识 */
  id: string;
  /** 分类名称 */
  name: string;
  /** 分类标题（用于显示） */
  title: string;
  /** 所属父分类 ID */
  parentId?: string;
  /** 分类描述 */
  description?: string;
  /** 排序权重 */
  sort?: number;
}
