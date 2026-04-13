/**
 * API 数据文件 - DOM 操作模块
 * 包含文档处理相关的所有 API
 */
import type { ApiItem } from '@/types';

export const domApiItems: ApiItem[] = [
  // ==================== 内部插入 ====================
  {
    id: 'append-contentfn',
    name: 'append(content|fn)',
    title: 'append(content|fn)',
    categoryId: 'dom',
    parentCategoryId: 'dom-internal',
    description: '向每个匹配的元素内部追加内容。内容可以是 HTML 字符串、DOM 元素或 jQuery 对象。',
    syntax: '.append(content) / .append(function(index, html))',
    parameters: [
      { name: 'content', type: 'String, Element, jQuery', description: '要追加到目标内部的元素、HTML 字符串或 jQuery 对象' },
    ],
    returnValue: 'jQuery',
    examples: [
      {
        title: '追加内容',
        code: `$("p").append("<b>Hello</b>");`,
        description: '向所有 p 元素内部追加一个加粗文本',
      },
    ],
    version: '1.0',
  },
  {
    id: 'appendto',
    name: 'appendTo(content)',
    title: 'appendTo(content)',
    categoryId: 'dom',
    parentCategoryId: 'dom-internal',
    description: '把所有匹配的元素追加到另一个指定的元素元素集合中。',
    syntax: '.appendTo(target)',
    parameters: [
      { name: 'target', type: 'String, Selector, Element, jQuery', description: '要追加到的目标' },
    ],
    returnValue: 'jQuery',
    examples: [
      {
        title: '追加到指定元素',
        code: `$("<span>World!</span>").appendTo("p");`,
        description: '创建一个 span 元素并追加到所有 p 元素中',
      },
    ],
    version: '1.0',
  },
  {
    id: 'prepend-contentfn',
    name: 'prepend(content|fn)',
    title: 'prepend(content|fn)',
    categoryId: 'dom',
    parentCategoryId: 'dom-internal',
    description: '向每个匹配的元素内部前置内容。',
    syntax: '.prepend(content) / .prepend(function(index, html))',
    parameters: [
      { name: 'content', type: 'String, Element, jQuery', description: '要插入到每个元素内部前端的内容' },
    ],
    returnValue: 'jQuery',
    examples: [
      {
        title: '前置内容',
        code: `$("p").prepend("<b>Hello</b>");`,
        description: '向所有 p 元素内部的前端插入内容',
      },
    ],
    version: '1.0',
  },
  {
    id: 'prependto',
    name: 'prependTo(content)',
    title: 'prependTo(content)',
    categoryId: 'dom',
    parentCategoryId: 'dom-internal',
    description: '把所有匹配的元素前置到另一个指定的元素集合中。',
    syntax: '.prependTo(target)',
    parameters: [
      { name: 'target', type: 'String, Selector', description: '要前置到的目标' },
    ],
    returnValue: 'jQuery',
    version: '1.0',
  },
  // ==================== 外部插入 ====================
  {
    id: 'after-contentfn',
    name: 'after(content|fn)',
    title: 'after(content|fn)',
    categoryId: 'dom',
    parentCategoryId: 'dom-external',
    description: '在每个匹配的元素之后插入内容。',
    syntax: '.after(content) / .after(function(index))',
    parameters: [
      { name: 'content', type: 'String, Element, jQuery', description: '要插入的内容' },
    ],
    returnValue: 'jQuery',
    examples: [
      {
        title: '在元素后插入',
        code: `$("p").after("<b>Hello</b>");`,
        description: '在每个 p 元素后面插入内容',
      },
    ],
    version: '1.0',
  },
  {
    id: 'before-contentfn',
    name: 'before(content|fn)',
    title: 'before(content|fn)',
    categoryId: 'dom',
    parentCategoryId: 'dom-external',
    description: '在每个匹配的元素之前插入内容。',
    syntax: '.before(content) / .before(function(index))',
    parameters: [
      { name: 'content', type: 'String, Element, jQuery', description: '要插入的内容' },
    ],
    returnValue: 'jQuery',
    version: '1.0',
  },
  {
    id: 'insertafter',
    name: 'insertAfter(content)',
    title: 'insertAfter(content)',
    categoryId: 'dom',
    parentCategoryId: 'dom-external',
    description: '把所有匹配的元素插入到另一个指定的元素集合的后面。',
    syntax: '.insertAfter(target)',
    parameters: [
      { name: 'target', type: 'String, Selector', description: '插入目标' },
    ],
    returnValue: 'jQuery',
    version: '1.0',
  },
  {
    id: 'insertbefore',
    name: 'insertBefore(content)',
    title: 'insertBefore(content)',
    categoryId: 'dom',
    parentCategoryId: 'dom-external',
    description: '把所有匹配的元素插入到另一个指定的元素集合的前面。',
    syntax: '.insertBefore(target)',
    parameters: [
      { name: 'target', type: 'String, Selector', description: '插入目标' },
    ],
    returnValue: 'jQuery',
    version: '1.0',
  },
  // ==================== 包裹 ====================
  {
    id: 'wrap',
    name: 'wrap(html|ele|fn)',
    title: 'wrap(html|element|fn)',
    categoryId: 'dom',
    parentCategoryId: 'dom-wrapping',
    description: '把每个匹配的元素用指定的 HTML 结构或其它元素包裹起来。',
    syntax: '.wrap(wrappingElement) / .wrap(function(index))',
    parameters: [
      { name: 'wrappingElement', type: 'String, jQuery, Element', description: '用于包裹目标元素的 HTML 结构或元素' },
    ],
    returnValue: 'jQuery',
    examples: [
      {
        title: '用 HTML 包裹',
        code: `$("p").wrap("<div class='wrapper'></div>");`,
        description: '用 div 元素包裹所有 p 元素',
      },
    ],
    version: '1.0',
  },
  {
    id: 'unwrap',
    name: 'unwrap()',
    title: 'unwrap()',
    categoryId: 'dom',
    parentCategoryId: 'dom-wrapping',
    description: '移除匹配元素的父元素。',
    syntax: '.unwrap()',
    returnValue: 'jQuery',
    version: '1.4',
  },
  {
    id: 'wrapall',
    name: 'wrapAll(html|ele)',
    title: 'wrapAll(html|ele)',
    categoryId: 'dom',
    parentCategoryId: 'dom-wrapping',
    description: '将所有匹配的元素用一个元素来包裹起来。',
    syntax: '.wrapAll(wrappingElement)',
    parameters: [
      { name: 'wrappingElement', type: 'String, jQuery, Element', description: '包裹元素' },
    ],
    returnValue: 'jQuery',
    version: '1.2',
  },
  {
    id: 'wrapinner',
    name: 'wrapInner(html|ele|fn)',
    title: 'wrapInner(html|ele|fn)',
    categoryId: 'dom',
    parentCategoryId: 'dom-wrapping',
    description: '将每一个匹配的元素的子内容（包括文本节点）用 HTML 结构包裹起来。',
    syntax: '.wrapInner(wrappingElement) / .wrapInner(function(index))',
    returnValue: 'jQuery',
    version: '1.2',
  },
  // ==================== 替换 ====================
  {
    id: 'replacewith',
    name: 'replaceWith(content|fn)',
    title: 'replaceWith(content|fn)',
    categoryId: 'dom',
    parentCategoryId: 'dom-replacement',
    description: '将所有匹配的元素替换成指定的 HTML 或 DOM 元素。',
    syntax: '.replaceWith(newContent) / .replaceWith(function)',
    parameters: [
      { name: 'newContent', type: 'String, Element, jQuery, Function', description: '用于替换的内容' },
    ],
    returnValue: 'jQuery',
    version: '1.2',
  },
  {
    id: 'replaceall',
    name: 'replaceAll(selector)',
    title: 'replaceAll(selector)',
    categoryId: 'dom',
    parentCategoryId: 'dom-replacement',
    description: '用匹配的元素替换掉所有 selector 匹配到的元素。',
    syntax: '.replaceAll(target)',
    parameters: [
      { name: 'target', type: 'String, Selector', description: '要被替换的目标' },
    ],
    returnValue: 'jQuery',
    version: '1.2',
  },
  // ==================== 删除 ====================
  {
    id: 'empty',
    name: 'empty()',
    title: 'empty()',
    categoryId: 'dom',
    parentCategoryId: 'dom-removal',
    description: '删除匹配的元素集合中所有的子节点。',
    syntax: '.empty()',
    returnValue: 'jQuery',
    examples: [
      {
        title: '清空内容',
        code: `$("p").empty();`,
        description: '清空所有 p 元素的子节点和文本内容',
      },
    ],
    version: '1.0',
  },
  {
    id: 'remove-expr',
    name: 'remove([expr])',
    title: 'remove([expr])',
    categoryId: 'dom',
    parentCategoryId: 'dom-removal',
    description: '从 DOM 中删除所有匹配的元素。这个方法不会把匹配的元素从 jQuery 对象中删除，因而可以在将来再使用这些匹配的元素。',
    syntax: '.remove([selector])',
    parameters: [
      { name: 'selector', type: 'String', optional: true, description: '用于筛选要移除的元素的表达式' },
    ],
    returnValue: 'jQuery',
    examples: [
      {
        title: '移除元素',
        code: `$("p").remove(".special");`,
        description: '移除所有带有 special 类的 p 元素',
      },
    ],
    version: '1.0',
  },
  {
    id: 'detach-expr',
    name: 'detach([expr])',
    title: 'detach([expr])',
    categoryId: 'dom',
    parentCategoryId: 'dom-removal',
    description: '从 DOM 中移除所有匹配的元素。与 remove() 不同的是，detach() 会保留所有绑定的事件、附加的数据。',
    syntax: '.detach([selector])',
    returnValue: 'jQuery',
    version: '1.4',
  },
  // ==================== 复制 ====================
  {
    id: 'clone',
    name: 'clone([Even[,deepEven]])',
    title: 'clone([Even[,deepEven]])',
    categoryId: 'dom',
    parentCategoryId: 'dom-copying',
    description: '克隆匹配的 DOM 元素并且选中这些克隆的副本。',
    syntax: '.clone([withEventsAndData][,deepWithDataAndEvents])',
    parameters: [
      { name: 'withEventsAndData', type: 'Boolean', optional: true, description: '设为 true 则同时复制元素的事件和数据' },
      { name: 'deepWithDataAndEvents', type: 'Boolean', optional: true, description: '设为 true 则同时复制子元素的事件和数据' },
    ],
    returnValue: 'jQuery',
    examples: [
      {
        title: '克隆元素',
        code: `$("b").clone().prependTo("p");`,
        description: '克隆所有 b 元素并插入到每个 p 元素的前面',
      },
    ],
    version: '1.0',
  },
];
