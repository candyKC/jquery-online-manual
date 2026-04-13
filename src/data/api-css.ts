/**
 * API 数据文件 - CSS 模块
 * 包含 CSS 样式、位置和尺寸操作相关的 API
 */
import type { ApiItem } from '@/types';

export const cssApiItems: ApiItem[] = [
  // ==================== CSS ====================
  {
    id: 'css-name',
    name: 'css(name|pro|[,val|fn])',
    title: 'css(name|property|[,value|fn])',
    categoryId: 'css',
    parentCategoryId: 'css-style',
    description: '访问匹配元素的样式属性或设置 CSS 属性。',
    syntax: '.css(propertyName) / .css(propertyNames) / .css(propertyName, value) / .css(properties) / .css(propertyName, function(index, value))',
    parameters: [
      { name: 'propertyName', type: 'String', description: 'CSS 属性名' },
      { name: 'value', type: 'String, Number', description: '要设置的值' },
      { name: 'properties', type: 'Object', description: '要设置的属性-值对' },
    ],
    returnValue: 'String, Array, jQuery',
    examples: [
      {
        title: '获取样式',
        code: `var color = $("div").css("color");`,
        description: '获取第一个 div 的 color 属性值',
      },
      {
        title: '设置样式',
        code: `$("p").css("color", "red");\n$("p").css({\n  "color": "#ff0011",\n  "background": "blue"\n});`,
        description: '设置段落的字体颜色和背景色',
      },
    ],
    version: '1.0',
  },
  // ==================== 位置 ====================
  {
    id: 'offset-coordinates',
    name: 'offset([coordinates])',
    title: 'offset([coordinates])',
    categoryId: 'css',
    parentCategoryId: 'css-position',
    description: '获取或设置匹配元素相对于文档的偏移。返回一个包含 top 和 left 属性的对象。',
    syntax: '.offset() / .offset(coordinates) / .offset(function(index, coords))',
    parameters: [
      { name: 'coordinates', type: 'Object', optional: true, description: '包含 top 和 left 属性的对象，如 { top: 10, left: 30 }' },
    ],
    returnValue: 'Object, jQuery',
    examples: [
      {
        title: '获取偏移位置',
        code: `var offset = $("p").offset();\nconsole.log("top: " + offset.top + ", left: " + offset.left);`,
        description: '获取段落的偏移位置',
      },
    ],
    version: '1.2',
  },
  {
    id: 'position',
    name: 'position()',
    title: 'position()',
    categoryId: 'css',
    parentCategoryId: 'css-position',
    description: '获取匹配元素相对父元素的偏移。返回一个包含 top 和 left 属性的对象。',
    syntax: '.position()',
    returnValue: 'Object',
    examples: [
      {
        title: '获取相对位置',
        code: `var position = $("p").position();\nconsole.log("top: " + position.top + ", left: " + position.left);`,
        description: '获取段落相对于定位父元素的偏移位置',
      },
    ],
    version: '1.2',
  },
  {
    id: 'scrolltop-val',
    name: 'scrollTop([val])',
    title: 'scrollTop([val])',
    categoryId: 'css',
    parentCategoryId: 'css-position',
    description: '获取或设置匹配元素相对滚动条顶部的偏移。',
    syntax: '.scrollTop() / .scrollTop(value)',
    parameters: [
      { name: 'value', type: 'Number', optional: true, description: '要设置的垂直滚动条偏移值' },
    ],
    returnValue: 'Number, jQuery',
    examples: [
      {
        title: '设置滚动位置',
        code: `$("div.demo").scrollTop(300);`,
        description: '设置 div 的垂直滚动位置为 300px',
      },
    ],
    version: '1.2.6',
  },
  {
    id: 'scrollleft-val',
    name: 'scrollLeft([val])',
    title: 'scrollLeft([val])',
    categoryId: 'css',
    parentCategoryId: 'css-position',
    description: '获取或设置匹配元素相对滚动条左侧的偏移。',
    syntax: '.scrollLeft() / .scrollLeft(value)',
    parameters: [
      { name: 'value', type: 'Number', optional: true, description: '要设置的水平滚动条偏移值' },
    ],
    returnValue: 'Number, jQuery',
    version: '1.2.6',
  },
  // ==================== 尺寸 ====================
  {
    id: 'height-valfn',
    name: 'height([val|fn])',
    title: 'height([val|fn])',
    categoryId: 'css',
    parentCategoryId: 'css-dimension',
    description: '获取或设置匹配元素当前计算的高度值（px）。',
    syntax: '.height() / .height(value) / .height(function(index, height))',
    parameters: [
      { name: 'value', type: 'String, Number', optional: true, description: '要设置的值，可以是数字或带单位的字符串' },
    ],
    returnValue: 'Number, jQuery',
    examples: [
      {
        title: '获取高度',
        code: `var height = $("p").height();`,
        description: '获取第一个段落的高度',
      },
    ],
    version: '1.0',
  },
  {
    id: 'width-valfn',
    name: 'width([val|fn])',
    title: 'width([val|fn])',
    categoryId: 'css',
    parentCategoryId: 'css-dimension',
    description: '获取或设置匹配元素当前计算的宽度值（px）。',
    syntax: '.width() / .width(value) / .width(function(index, width))',
    parameters: [
      { name: 'value', type: 'String, Number', optional: true, description: '要设置的宽度值' },
    ],
    returnValue: 'Number, jQuery',
    version: '1.0',
  },
  {
    id: 'innerheight',
    name: 'innerHeight()',
    title: 'innerHeight()',
    categoryId: 'css',
    parentCategoryId: 'css-dimension',
    description: '获取第一个匹配元素内部区域高度（包括内边距，不包括边框和外边距）。',
    syntax: '.innerHeight()',
    returnValue: 'Number',
    examples: [
      {
        title: '获取内部高度',
        code: `var height = $("p").innerHeight();`,
        description: '获取段落的内部高度（含内边距）',
      },
    ],
    version: '1.2.6',
  },
  {
    id: 'innerwidth',
    name: 'innerWidth()',
    title: 'innerWidth()',
    categoryId: 'css',
    parentCategoryId: 'css-dimension',
    description: '获取第一个匹配元素内部区域宽度（包括内边距，不包括边框和外边距）。',
    syntax: '.innerWidth()',
    returnValue: 'Number',
    version: '1.2.6',
  },
  {
    id: 'outerheight',
    name: 'outerHeight([soptions])',
    title: 'outerHeight([options])',
    categoryId: 'css',
    parentCategoryId: 'css-dimension',
    description: '获取第一个匹配元素外部高度（默认包括内边距和边框）。',
    syntax: '.outerHeight([options])',
    parameters: [
      { name: 'options', type: 'Boolean', optional: true, description: '设为 true 时，计算外边距也在内' },
    ],
    returnValue: 'Number',
    version: '1.2.6',
  },
  {
    id: 'outerwidth',
    name: 'outerWidth([options])',
    title: 'outerWidth([options])',
    categoryId: 'css',
    parentCategoryId: 'css-dimension',
    description: '获取第一个匹配元素外部宽度（默认包括内边距和边框）。',
    syntax: '.outerWidth([options])',
    parameters: [
      { name: 'options', type: 'Boolean', optional: true, description: '设为 true 时，计算外边距也在内' },
    ],
    returnValue: 'Number',
    version: '1.2.6',
  },
];
