/**
 * API 数据文件 - 属性模块
 * 包含 HTML 属性、CSS 类和内容操作相关的 API
 */
import type { ApiItem } from '@/types';

export const attributesApiItems: ApiItem[] = [
  // ==================== 属性操作 ====================
  {
    id: 'attr-name',
    name: 'attr(name|pro|key,val|fn)',
    title: 'attr(name|properties|key,value|fn)',
    categoryId: 'attributes',
    parentCategoryId: 'attr-attributes',
    description: '设置或返回被选元素的属性值。',
    syntax: '.attr(name) / .attr(key, value) / .attr(properties) / .attr(key, fn)',
    parameters: [
      { name: 'name', type: 'String', description: '要获取的属性名称' },
      { name: 'key', type: 'String', description: '要设置的属性名称' },
      { name: 'value', type: 'String, Object, Array', description: '要设置的属性值' },
      { name: 'properties', type: 'Object', description: '要设置的属性-值对集合' },
      { name: 'fn', type: 'Function', description: '返回属性值的函数' },
    ],
    returnValue: 'String, jQuery',
    examples: [
      {
        title: '获取属性值',
        code: `var title = $("img").attr("title");\nconsole.log(title);`,
        description: '获取图片的 title 属性',
      },
      {
        title: '设置属性值',
        code: `$("img").attr("alt", "jQuery Logo");`,
        description: '为所有图片设置 alt 属性',
      },
      {
        title: '同时设置多个属性',
        code: `$("img").attr({\n  src: "logo.png",\n  alt: "Logo",\n  title: "jQuery"\n});`,
        description: '一次性为图片设置多个属性',
      },
    ],
    version: '1.0',
  },
  {
    id: 'removeattr',
    name: 'removeAttr(name)',
    title: 'removeAttr(name)',
    categoryId: 'attributes',
    parentCategoryId: 'attr-attributes',
    description: '从每个匹配的元素中删除一个属性。',
    syntax: '.removeAttr(name)',
    parameters: [
      { name: 'name', type: 'String', description: '要移除的属性名' },
    ],
    returnValue: 'jQuery',
    examples: [
      {
        title: '移除属性',
        code: `$("input").removeAttr("disabled");`,
        description: '移除所有输入框的 disabled 属性',
      },
    ],
    version: '1.0',
  },
  {
    id: 'prop-npvf',
    name: 'prop(n|p|k,v|f)',
    title: 'prop(name|properties|key,value|fn)',
    categoryId: 'attributes',
    parentCategoryId: 'attr-attributes',
    description: '获取在匹配的元素集中的第一个元素的属性值或设置一个或多个属性。',
    syntax: '.prop(name) / .prop(key, value) / .prop(properties) / .prop(key, fn)',
    parameters: [
      { name: 'name', type: 'String', description: '要获取的属性名' },
      { name: 'key', type: 'String', description: '要设置的属性名' },
      { name: 'value', type: 'Any', description: '要设置的属性值' },
    ],
    returnValue: 'Any, jQuery',
    examples: [
      {
        title: '获取 checkbox 状态',
        code: `$("input[type='checkbox']").prop("checked");`,
        description: '获取第一个复选框的选中状态',
      },
    ],
    version: '1.6+',
  },
  {
    id: 'removeprop',
    name: 'removeProp(name)',
    title: 'removeProp(name)',
    categoryId: 'attributes',
    parentCategoryId: 'attr-attributes',
    description: '用来删除由 .prop() 方法设置的属性集。',
    syntax: '.removeProp(name)',
    parameters: [
      { name: 'name', type: 'String', description: '要移除的属性名' },
    ],
    returnValue: 'jQuery',
    examples: [
      {
        title: '移除属性',
        code: `var $p = $("p");\n$p.prop("luggageCode", 1234);\n$p.removeProp("luggageCode");`,
        description: '移除之前通过 prop 设置的自定义属性',
      },
    ],
    version: '1.6+',
  },
  // ==================== CSS 类操作 ====================
  {
    id: 'addclass',
    name: 'addClass(class|fn)',
    title: 'addClass(class|fn)',
    categoryId: 'attributes',
    parentCategoryId: 'attr-class',
    description: '为每个匹配的元素添加指定的类名。',
    syntax: '.addClass(className) / .addClass(function(index, currentClass))',
    parameters: [
      { name: 'className', type: 'String', description: '一个或多个要添加的 CSS 类名（空格分隔）' },
      { name: 'function(index, currentClass)', type: 'Function', description: '返回要添加的类名的函数' },
    ],
    returnValue: 'jQuery',
    examples: [
      {
        title: '添加类名',
        code: `$("p").addClass("highlight selected");`,
        description: '为所有段落元素添加 highlight 和 selected 类',
      },
      {
        title: '使用函数添加类名',
        code: `$("ul li").addClass(function(index) {\n  return "item-" + index;\n});`,
        description: '为每个 li 元素添加不同的类名',
      },
    ],
    version: '1.0',
  },
  {
    id: 'removeclass',
    name: 'removeClass([class|fn])',
    title: 'removeClass([class|fn])',
    categoryId: 'attributes',
    parentCategoryId: 'attr-class',
    description: '从所有匹配的元素中删除全部或者指定的类。',
    syntax: '.removeClass([className]) / .removeClass(function(index, currentClass))',
    parameters: [
      { name: 'className', type: 'String', optional: true, description: '要移除的 CSS 类名' },
    ],
    returnValue: 'jQuery',
    examples: [
      {
        title: '移除类名',
        code: `$("p").removeClass("highlight");`,
        description: '从所有段落中移除 highlight 类',
      },
    ],
    version: '1.0',
  },
  {
    id: 'toggleclass',
    name: 'toggleClass(class|fn[,sw])',
    title: 'toggleClass(class|fn[,switch])',
    categoryId: 'attributes',
    parentCategoryId: 'attr-class',
    description: '如果存在（不存在）就删除（添加）一个类。',
    syntax: '.toggleClass(className) / .toggleClass(className, switch) / .toggleClass(function(index, class, switch))',
    parameters: [
      { name: 'className', type: 'String', description: '要切换的 CSS 类名' },
      { name: 'switch', type: 'Boolean', optional: true, description: '用于决定是否添加或移除类的布尔值' },
    ],
    returnValue: 'jQuery',
    examples: [
      {
        title: '切换类名',
        code: `$("p").toggleClass("highlight");`,
        description: '切换所有段落的 highlight 类',
      },
    ],
    version: '1.0',
  },
  // ==================== HTML/文本/值操作 ====================
  {
    id: 'html-valfn',
    name: 'html([val|fn])',
    title: 'html([val|fn])',
    categoryId: 'attributes',
    parentCategoryId: 'attr-content',
    description: '获取或设置第一个匹配元素的 HTML 内容。',
    syntax: '.html() / .html(htmlString) / .html(function(index, oldhtml))',
    parameters: [
      { name: 'htmlString', type: 'String', optional: true, description: '要设置的 HTML 内容' },
    ],
    returnValue: 'String, jQuery',
    examples: [
      {
        title: '获取 HTML 内容',
        code: `var content = $("div").html();\nconsole.log(content);`,
        description: '获取 div 的 HTML 内容',
      },
      {
        title: '设置 HTML 内容',
        code: `$("div").html("<span class='red'>Hello</span> <b>World</b>");`,
        description: '设置 div 的 HTML 内容',
      },
    ],
    version: '1.0',
  },
  {
    id: 'text-valfn',
    name: 'text([val|fn])',
    title: 'text([val|fn])',
    categoryId: 'attributes',
    parentCategoryId: 'attr-content',
    description: '获取或设置所有匹配元素的文本内容。',
    syntax: '.text() / .text(textString) / .text(function(index, text))',
    parameters: [
      { name: 'textString', type: 'String', optional: true, description: '要设置的文本内容' },
    ],
    returnValue: 'String, jQuery',
    examples: [
      {
        title: '获取文本',
        code: `var text = $("p:first").text();`,
        description: '获取第一个段落的文本内容',
      },
    ],
    version: '1.0',
  },
  {
    id: 'val-valfn',
    name: 'val([val|fn|arr])',
    title: 'val([val|fn|arr])',
    categoryId: 'attributes',
    parentCategoryId: 'attr-content',
    description: '获取或设置匹配元素的当前值（用于表单元素）。',
    syntax: '.val() / .val(value) / .val(function(index, value))',
    parameters: [
      { name: 'value', type: 'String, Array', optional: true, description: '要设置的值' },
    ],
    returnValue: 'String, Array, jQuery',
    examples: [
      {
        title: '获取输入值',
        code: `var inputValue = $("input").val();`,
        description: '获取输入框的值',
      },
      {
        title: '设置下拉框选中值',
        code: `$("select").val("apple");`,
        description: '设置下拉框的选中值',
      },
      {
        title: '设置多选框选中',
        code: `$("input[type='checkbox']").val(["check1", "check2"]);`,
        description: '设置复选框的选中状态',
      },
    ],
    version: '1.0',
  },
];
