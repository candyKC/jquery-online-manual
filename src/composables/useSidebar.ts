/**
 * 侧边栏状态组合式函数
 * 管理侧边栏的展开/收起状态
 */
import { ref } from 'vue';

/**
 * 侧边栏状态管理
 */
export const useSidebar = () => {
  // 展开的组 ID 集合
  const expandedGroups = ref<Set<string>>(new Set());

  /**
   * 切换组的展开/收起状态
   * @param groupId 组 ID
   */
  const toggleGroup = (groupId: string) => {
    if (expandedGroups.value.has(groupId)) {
      expandedGroups.value.delete(groupId);
    } else {
      expandedGroups.value.add(groupId);
    }
  };

  /**
   * 检查组是否展开
   * @param groupId 组 ID
   */
  const isGroupExpanded = (groupId: string): boolean => {
    return expandedGroups.value.has(groupId);
  };

  /**
   * 展开指定组
   * @param groupId 组 ID
   */
  const expandGroup = (groupId: string) => {
    expandedGroups.value.add(groupId);
  };

  /**
   * 收起指定组
   * @param groupId 组 ID
   */
  const collapseGroup = (groupId: string) => {
    expandedGroups.value.delete(groupId);
  };

  /**
   * 展开所有组
   * @param groupIds 组 ID 数组
   */
  const expandAll = (groupIds: string[]) => {
    groupIds.forEach(id => expandedGroups.value.add(id));
  };

  /**
   * 收起所有组
   */
  const collapseAll = () => {
    expandedGroups.value.clear();
  };

  return {
    expandedGroups,
    toggleGroup,
    isGroupExpanded,
    expandGroup,
    collapseGroup,
    expandAll,
    collapseAll,
  };
};
