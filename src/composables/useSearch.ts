/**
 * 搜索功能组合式函数
 * 提供 API 搜索相关逻辑
 */
import { ref, computed } from 'vue';
import { searchApi } from '@/data';
import type { ApiItem } from '@/types';

/**
 * 搜索状态
 */
export interface SearchState {
  keyword: string;
  results: ApiItem[];
  loading: boolean;
}

/**
 * 搜索组合式函数
 * @returns 搜索相关的状态和函数
 */
export const useSearch = () => {
  // 搜索关键词
  const keyword = ref('');
  // 加载状态
  const loading = ref(false);

  /**
   * 搜索结果（响应式计算属性）
   */
  const results = computed<ApiItem[]>(() => {
    if (!keyword.value.trim()) {
      return [];
    }
    return searchApi(keyword.value);
  });

  /**
   * 是否有结果
   */
  const hasResults = computed(() => results.value.length > 0);

  /**
   * 清空搜索
   */
  const clearSearch = () => {
    keyword.value = '';
  };

  /**
   * 设置搜索关键词
   */
  const setKeyword = (value: string) => {
    keyword.value = value;
  };

  return {
    keyword,
    loading,
    results,
    hasResults,
    clearSearch,
    setKeyword,
  };
};
