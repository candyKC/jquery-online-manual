/**
 * API 数据文件 - 选择器模块
 * 包含 jQuery 选择器相关的所有 API
 */
import type { ApiItem } from '@/types';

export const selectorApiItems: ApiItem[] = [
  // ==================== 基本选择器 ====================
  {
    id: 'id-selector',
    name: '#id',
    title: '#id',
    categoryId: 'selectors',
    parentCategoryId: 'selectors-basic',
    description: '根据给定的 id 属性匹配一个元素。',
    syntax: `$('#id')`,
    examples: [
      {
        title: '通过 id 查找元素',
        code: `$("#myDiv").css("border", "1px solid red");`,
        description: '给 id 为 myDiv 的元素添加红色边框',
      },
    ],
    version: '1.0',
  },
  {
    id: 'element-selector',
    name: 'element',
    title: 'element',
    categoryId: 'selectors',
    parentCategoryId: 'selectors-basic',
    description: '根据给定的元素标签名匹配所有元素。',
    syntax: `$('element')`,
    examples: [
      {
        title: '查找所有 div 元素',
        code: `$("div").addClass("highlight");`,
        description: '给所有 div 元素添加 highlight 类',
      },
    ],
    version: '1.0',
  },
  {
    id: 'class-selector',
    name: '.class',
    title: '.class',
    categoryId: 'selectors',
    parentCategoryId: 'selectors-basic',
    description: '根据给定的 css 类名匹配所有元素。',
    syntax: `$('.class')`,
    examples: [
      {
        title: '查找所有指定类的元素',
        code: `$(".active").show();`,
        description: '显示所有 class 为 active 的元素',
      },
    ],
    version: '1.0',
  },
  {
    id: 'all-selector',
    name: '*',
    title: '*',
    categoryId: 'selectors',
    parentCategoryId: 'selectors-basic',
    description: '匹配所有元素。',
    syntax: `$("*")`,
    examples: [
      {
        title: '选择所有元素',
        code: `$("*").css("margin", 0);`,
        description: '将所有元素的外边距设为 0',
      },
    ],
    version: '1.0',
  },
  {
    id: 'selector-comma',
    name: 'selector1,selectorN',
    title: 'selector1,selector2,selectorN',
    categoryId: 'selectors',
    parentCategoryId: 'selectors-basic',
    description: '将每一个选择器匹配到的元素合并后一起返回。',
    syntax: `$('selector1,selector2,selectorN')`,
    examples: [
      {
        title: '多个选择器组合',
        code: `$("div,span,p.myClass").css("color", "red");`,
        description: '将所有 div、span 和 class 为 myClass 的 p 元素设为红色',
      },
    ],
    version: '1.0',
  },
  // ==================== 层级选择器 ====================
  {
    id: 'ancestor-descendant',
    name: 'ancestor descendant',
    title: 'ancestor descendant',
    categoryId: 'selectors',
    parentCategoryId: 'selectors-hierarchy',
    description: '在给定的祖先元素下匹配所有的后代元素（不仅是子元素）。',
    syntax: `$('ancestor descendant')`,
    examples: [
      {
        title: '后代选择器',
        code: `$("form input").css("border", "1px solid blue");`,
        description: '给 form 元素内的所有 input 元素添加蓝色边框',
      },
    ],
    version: '1.0',
  },
  {
    id: 'parent-child',
    name: 'parent > child',
    title: 'parent > child',
    categoryId: 'selectors',
    parentCategoryId: 'selectors-hierarchy',
    description: '在给定的父元素下匹配所有的子元素。',
    syntax: `$('parent > child')`,
    examples: [
      {
        title: '子元素选择器',
        code: `$("ul > li").addClass("first-level");`,
        description: '给 ul 的直接子元素 li 添加类',
      },
    ],
    version: '1.0',
  },
  {
    id: 'prev-next',
    name: 'prev + next',
    title: 'prev + next',
    categoryId: 'selectors',
    parentCategoryId: 'selectors-hierarchy',
    description: '匹配所有紧接在 prev 元素后的 next 元素。',
    syntax: `$('prev + next')`,
    examples: [
      {
        title: '相邻兄弟选择器',
        code: `$("label + input").css("margin-left", "10px");`,
        description: '给紧接在 label 后的 input 元素添加左边距',
      },
    ],
    version: '1.0',
  },
  {
    id: 'prev-siblings',
    name: 'prev ~ siblings',
    title: 'prev ~ siblings',
    categoryId: 'selectors',
    parentCategoryId: 'selectors-hierarchy',
    description: '匹配 prev 元素之后的所有兄弟元素。',
    syntax: `$('prev ~ siblings')`,
    examples: [
      {
        title: '兄弟选择器',
        code: `$("#prev ~ div").hide();`,
        description: '隐藏 id 为 prev 的元素后面的所有 div 兄弟元素',
      },
    ],
    version: '1.0',
  },
  // ==================== 基本筛选器 ====================
  {
    id: 'selector-first',
    name: ':first',
    title: ':first',
    categoryId: 'selectors',
    parentCategoryId: 'selectors-basic-filter',
    description: '选择第一个匹配的元素。',
    syntax: `$('selector:first')`,
    examples: [
      {
        title: '第一个元素',
        code: `$("tr:first").css("font-weight", "bold");`,
        description: '将第一个 tr 元素的字体设为粗体',
      },
    ],
    version: '1.0',
  },
  {
    id: 'selector-not',
    name: ':not(selector)',
    title: ':not(selector)',
    categoryId: 'selectors',
    parentCategoryId: 'selectors-basic-filter',
    description: '选择所有不匹配给定选择器的元素。',
    syntax: `$('selector:not(selector)')`,
    examples: [
      {
        title: '排除选择器',
        code: `$("input:not(:checked)").css("opacity", "0.5");`,
        description: '给所有未选中的 input 元素降低透明度',
      },
    ],
    version: '1.0',
  },
  {
    id: 'selector-even',
    name: ':even',
    title: ':even',
    categoryId: 'selectors',
    parentCategoryId: 'selectors-basic-filter',
    description: '选择索引值为偶数的元素，从 0 开始计数。',
    syntax: `$('selector:even')`,
    examples: [
      {
        title: '偶数行选择',
        code: `$("tr:even").css("background-color", "#eee");`,
        description: '给所有偶数行添加背景色',
      },
    ],
    version: '1.0',
  },
  {
    id: 'selector-odd',
    name: ':odd',
    title: ':odd',
    categoryId: 'selectors',
    parentCategoryId: 'selectors-basic-filter',
    description: '选择索引值为奇数的元素，从 0 开始计数。',
    syntax: `$('selector:odd')`,
    examples: [
      {
        title: '奇数行选择',
        code: `$("tr:odd").css("background-color", "#fff");`,
        description: '给所有奇数行添加背景色',
      },
    ],
    version: '1.0',
  },
  {
    id: 'selector-eq',
    name: ':eq(index)',
    title: ':eq(index)',
    categoryId: 'selectors',
    parentCategoryId: 'selectors-basic-filter',
    description: '选择索引值等于给定值的元素，从 0 开始计数。',
    syntax: `$('selector:eq(index)')`,
    examples: [
      {
        title: '指定索引选择',
        code: `$("li:eq(2)").addClass("third");`,
        description: '给第三个 li 元素添加类',
      },
    ],
    version: '1.0',
  },
  {
    id: 'selector-gt',
    name: ':gt(index)',
    title: ':gt(index)',
    categoryId: 'selectors',
    parentCategoryId: 'selectors-basic-filter',
    description: '选择索引值大于给定值的元素，从 0 开始计数。',
    syntax: `$('selector:gt(index)')`,
    examples: [
      {
        title: '大于索引选择',
        code: `$("tr:gt(0)").hide();`,
        description: '隐藏除第一行外的所有表格行',
      },
    ],
    version: '1.0',
  },
  {
    id: 'selector-lt',
    name: ':lt(index)',
    title: ':lt(index)',
    categoryId: 'selectors',
    parentCategoryId: 'selectors-basic-filter',
    description: '选择索引值小于给定值的元素，从 0 开始计数。',
    syntax: `$('selector:lt(index)')`,
    examples: [
      {
        title: '小于索引选择',
        code: `$("li:lt(3)").addClass("top-three");`,
        description: '给前三个 li 元素添加类',
      },
    ],
    version: '1.0',
  },
  {
    id: 'selector-last',
    name: ':last',
    title: ':last',
    categoryId: 'selectors',
    parentCategoryId: 'selectors-basic-filter',
    description: '选择最后一个匹配的元素。',
    syntax: `$('selector:last')`,
    examples: [
      {
        title: '最后一个元素',
        code: `$("li:last").addClass("last");`,
        description: '给最后一个 li 元素添加类',
      },
    ],
    version: '1.0',
  },
  {
    id: 'selector-header',
    name: ':header',
    title: ':header',
    categoryId: 'selectors',
    parentCategoryId: 'selectors-basic-filter',
    description: '选择所有标题元素（h1 到 h6）。',
    syntax: `$(':header')`,
    examples: [
      {
        title: '标题元素选择',
        code: `$(":header").css("color", "navy");`,
        description: '将所有标题元素设为深蓝色',
      },
    ],
    version: '1.2',
  },
  {
    id: 'selector-animated',
    name: ':animated',
    title: ':animated',
    categoryId: 'selectors',
    parentCategoryId: 'selectors-basic-filter',
    description: '选择所有正在执行动画的元素。',
    syntax: `$(':animated')`,
    examples: [
      {
        title: '动画元素选择',
        code: `function runIt() {\n  $("div:not(:animated)").animate({ left: "+=20" }, 1000, runIt);\n}\nrunIt();`,
        description: '循环移动所有不在动画中的 div',
      },
    ],
    version: '1.2',
  },
  {
    id: 'selector-focus',
    name: ':focus',
    title: ':focus',
    categoryId: 'selectors',
    parentCategoryId: 'selectors-basic-filter',
    description: '选择当前获取焦点的元素。',
    syntax: `$(':focus')`,
    examples: [
      {
        title: '获取焦点元素',
        code: `$("input:focus").css("border-color", "blue");`,
        description: '给当前获取焦点的输入框添加蓝色边框',
      },
    ],
    version: '1.6+',
  },
  // ==================== 内容筛选器 ====================
  {
    id: 'selector-contains',
    name: ':contains(text)',
    title: ':contains(text)',
    categoryId: 'selectors',
    parentCategoryId: 'selectors-content',
    description: '选择包含指定文本的元素。',
    syntax: `$('selector:contains(text)')`,
    examples: [
      {
        title: '包含文本选择',
        code: `$("p:contains('Hello')").css("color", "green");`,
        description: '给包含 Hello 文本的段落添加绿色',
      },
    ],
    version: '1.1.4',
  },
  {
    id: 'selector-empty',
    name: ':empty',
    title: ':empty',
    categoryId: 'selectors',
    parentCategoryId: 'selectors-content',
    description: '选择没有子元素或没有文本内容的元素。',
    syntax: `$(':empty')`,
    examples: [
      {
        title: '空元素选择',
        code: `$("td:empty").text("N/A");`,
        description: '给所有空的表格单元格添加 N/A 文本',
      },
    ],
    version: '1.0',
  },
  {
    id: 'selector-has',
    name: ':has(selector)',
    title: ':has(selector)',
    categoryId: 'selectors',
    parentCategoryId: 'selectors-content',
    description: '选择包含至少一个匹配给定选择器的子元素的元素。',
    syntax: `$('selector:has(selector)')`,
    examples: [
      {
        title: '包含子元素选择',
        code: `$("div:has(p)").addClass("has-para");`,
        description: '给包含 p 子元素的 div 添加类',
      },
    ],
    version: '1.1.4',
  },
  {
    id: 'selector-parent',
    name: ':parent',
    title: ':parent',
    categoryId: 'selectors',
    parentCategoryId: 'selectors-content',
    description: '选择至少有一个子元素或有文本内容的元素。',
    syntax: `$(':parent')`,
    examples: [
      {
        title: '有内容元素选择',
        code: `$("td:parent").css("border", "1px solid black");`,
        description: '给有内容的表格单元格添加边框',
      },
    ],
    version: '1.0',
  },
  // ==================== 可见性筛选器 ====================
  {
    id: 'selector-hidden',
    name: ':hidden',
    title: ':hidden',
    categoryId: 'selectors',
    parentCategoryId: 'selectors-visibility',
    description: '选择所有不可见的元素。',
    syntax: `$(':hidden')`,
    examples: [
      {
        title: '隐藏元素选择',
        code: `$("tr:hidden").show();`,
        description: '显示所有隐藏的行',
      },
    ],
    version: '1.0',
  },
  {
    id: 'selector-visible',
    name: ':visible',
    title: ':visible',
    categoryId: 'selectors',
    parentCategoryId: 'selectors-visibility',
    description: '选择所有可见的元素。',
    syntax: `$(':visible')`,
    examples: [
      {
        title: '可见元素选择',
        code: `$("tr:visible").css("background", "yellow");`,
        description: '高亮所有可见的行',
      },
    ],
    version: '1.0',
  },
];
