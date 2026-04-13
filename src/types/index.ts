/**
 * 类型定义文件
 * 定义项目中使用的所有 TypeScript 接口和类型
 */

/**
 * API 项目接口
 * 表示单个 jQuery API 方法或属性
 */
export interface ApiItem {
  /** 唯一标识符 */
  id: string;
  /** API 名称 */
  name: string;
  /** 显示标题 */
  title: string;
  /** 所属分类 ID */
  categoryId: string;
  /** 所属父分类 ID */
  parentCategoryId?: string;
  /** 简短描述 */
  description: string;
  /** 详细说明（HTML 格式） */
  detail?: string;
  /** 语法说明 */
  syntax?: string;
  /** 参数说明 */
  parameters?: Parameter[];
  /** 返回值说明 */
  returnValue?: string;
  /** 使用示例 */
  examples?: CodeExample[];
  /** 支持的 jQuery 版本 */
  version?: string;
  /** 版本标记说明，如 1.9+、1.8*、1.7- */
  versionNote?: string;
  /** 是否已废弃 */
  deprecated?: boolean;
  /** 废弃说明 */
  deprecatedNote?: string;
  /** 相关链接 */
  related?: string[];
}

/**
 * 参数接口
 */
export interface Parameter {
  /** 参数名称 */
  name: string;
  /** 参数类型 */
  type: string;
  /** 是否可选 */
  optional?: boolean;
  /** 参数说明 */
  description: string;
}

/**
 * 代码示例接口
 */
export interface CodeExample {
  /** 示例标题 */
  title: string;
  /** 示例代码 */
  code: string;
  /** 代码说明 */
  description?: string;
  /** 是否为 HTML 代码 */
  isHtml?: boolean;
}

/**
 * 分类接口
 */
export interface Category {
  /** 唯一标识符 */
  id: string;
  /** 分类名称 */
  name: string;
  /** 显示标题 */
  title: string;
  /** 分类描述 */
  description?: string;
  /** 父分类 ID */
  parentId?: string;
  /** 排序权重 */
  sort?: number;
  /** 子分类列表 */
  children?: Category[];
  /** API 项目列表 */
  items?: ApiItem[];
}

/**
 * 搜索结果接口
 */
export interface SearchResult {
  /** API 项目 */
  item: ApiItem;
  /** 匹配分数 */
  score: number;
  /** 匹配类型：name、title、description */
  matchType: string;
}

/**
 * 主题配置接口
 */
export interface ThemeConfig {
  /** 主题色 */
  primaryColor: string;
  /** 侧边栏宽度 */
  sidebarWidth: string;
  /** 头部高度 */
  headerHeight: string;
}

/**
 * 菜单项接口（用于侧边栏）
 */
export interface MenuItem {
  /** 菜单 ID */
  id: string;
  /** 菜单标题 */
  title: string;
  /** 菜单路径 */
  path?: string;
  /** 子菜单 */
  children?: MenuItem[];
  /** 图标 */
  icon?: string;
  /** 是否展开 */
  expanded?: boolean;
}
