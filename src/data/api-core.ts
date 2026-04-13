/**
 * API 数据文件 - 核心模块
 * 包含 jQuery 核心（Core）相关的所有 API 方法
 * 所有示例均支持演示+代码展示
 */
import type { ApiItem } from '@/types';

export const coreApiItems: ApiItem[] = [
  // ==================== jQuery 核心函数 ====================
  {
    id: 'jquery-sel-context',
    name: 'jQuery([sel,[context]])',
    title: 'jQuery (selector, [context])',
    categoryId: 'core',
    parentCategoryId: 'core-function',
    description: '接收一个 CSS 选择器字符串，返回一个包含匹配的 DOM 元素的 jQuery 对象。',
    syntax: 'jQuery(selector, [context])',
    parameters: [
      { name: 'selector', type: 'String', description: '包含选择器表达式的字符串' },
      { name: 'context', type: 'Element, jQuery', optional: true, description: '作为待查找的 DOM 元素集、文档或 jQuery 对象' },
    ],
    returnValue: 'jQuery',
    examples: [
      {
        title: '查找所有 p 元素',
        description: '选择所有段落元素并改变文字颜色为红色',
        html: `<div class="demo-box">
  <p>这是第一段文字</p>
  <p>这是第二段文字</p>
  <p>这是第三段文字</p>
  <button id="btn1">点击改变颜色</button>
</div>`,
        css: `.demo-box { padding: 20px; border: 1px solid #ddd; }
.demo-box p { margin: 10px 0; }
.demo-box button { padding: 8px 16px; background: #007bff; color: white; border: none; cursor: pointer; }`,
        code: `$("#btn1").click(function() {
  $("p").css("color", "red");
});`,
        showDemo: true,
      },
      {
        title: '在特定上下文中查找',
        description: '在指定容器内查找元素',
        html: `<div class="demo-box">
  <div id="container1">
    <span>容器1内的span</span>
  </div>
  <div id="container2">
    <span>容器2内的span</span>
  </div>
  <button id="btn2">高亮容器1内的span</button>
</div>`,
        css: `.demo-box { padding: 20px; border: 1px solid #ddd; }
.demo-box div { margin: 10px 0; padding: 10px; background: #f5f5f5; }
.demo-box span { display: block; padding: 5px; background: #e9ecef; border-radius: 4px; }
.highlight { background: yellow !important; }
.demo-box button { padding: 8px 16px; background: #007bff; color: white; border: none; cursor: pointer; margin-top: 10px; }`,
        code: `$("#btn2").click(function() {
  $("span", "#container1").addClass("highlight");
});`,
        showDemo: true,
      },
    ],
    version: '1.0',
  },
  {
    id: 'jquery-html-ownerdoc',
    name: 'jQuery(html,[ownerDoc])',
    title: 'jQuery (html, [ownerDocument])',
    categoryId: 'core',
    parentCategoryId: 'core-function',
    description: '根据提供的原始 HTML 标记字符串，动态创建由 jQuery 对象包装的 DOM 元素。',
    syntax: 'jQuery(html, [ownerDocument])',
    parameters: [
      { name: 'html', type: 'String', description: '用于动态创建 DOM 元素的 HTML 字符串' },
      { name: 'ownerDocument', type: 'Document', optional: true, description: '新创建的 DOM 元素所在的文档' },
    ],
    returnValue: 'jQuery',
    examples: [
      {
        title: '动态创建元素',
        description: '创建新的 DOM 元素并添加到页面中',
        html: `<div class="demo-box">
  <div id="target">目标区域</div>
  <button id="btn-create">动态创建元素</button>
</div>`,
        css: `.demo-box { padding: 20px; border: 1px solid #ddd; }
#target { min-height: 50px; padding: 15px; background: #f0f0f0; margin-bottom: 10px; border-radius: 4px; }
.demo-box button { padding: 8px 16px; background: #28a745; color: white; border: none; cursor: pointer; }
.new-item { padding: 8px; margin: 5px 0; background: #d4edda; border-radius: 4px; border-left: 4px solid #28a745; }`,
        code: `$("#btn-create").click(function() {
  $("<div class='new-item'>动态创建的元素</div>").appendTo("#target");
});`,
        showDemo: true,
      },
    ],
    version: '1.0',
  },
  {
    id: 'jquery-callback',
    name: 'jQuery(callback)',
    title: 'jQuery (callback)',
    categoryId: 'core',
    parentCategoryId: 'core-function',
    description: '当 DOM 完全加载后执行指定的函数。这是 $(document).ready() 的简写形式。',
    syntax: 'jQuery(callback)',
    parameters: [
      { name: 'callback', type: 'Function', description: '当 DOM 加载完毕后要执行的函数' },
    ],
    returnValue: 'jQuery',
    examples: [
      {
        title: 'DOM 就绪后执行',
        description: 'DOM 加载完毕后修改元素内容',
        html: `<div class="demo-box">
  <p id="ready-text">等待 DOM 加载...</p>
</div>`,
        css: `.demo-box { padding: 20px; border: 1px solid #ddd; }
#ready-text { color: #666; font-size: 16px; }`,
        code: `// 简写形式，DOM 就绪后执行
$(function() {
  $("#ready-text")
    .text("DOM 已就绪！")
    .css("color", "green")
    .css("font-weight", "bold");
});`,
        showDemo: true,
      },
    ],
    version: '1.0',
  },
  {
    id: 'jquery-holdready',
    name: 'jQuery.holdReady(hold)',
    title: 'jQuery.holdReady(hold)',
    categoryId: 'core',
    parentCategoryId: 'core-function',
    description: '暂停或恢复 ready 事件的执行。通常用于在 ready 事件触发前动态加载额外的脚本。',
    syntax: 'jQuery.holdReady(hold)',
    parameters: [
      { name: 'hold', type: 'Boolean', description: '指示是否暂停 ready 事件执行' },
    ],
    returnValue: 'undefined',
    examples: [
      {
        title: '延迟 ready 事件',
        code: `$.holdReady(true);\n$.getScript("myplugin.js", function() {\n  $.holdReady(false);\n});`,
        description: '在加载 myplugin.js 完成之前暂停 ready 事件的执行',
      },
    ],
    version: '1.6+',
  },
  // ==================== jQuery 对象访问 ====================
  {
    id: 'each-callback',
    name: 'each(callback)',
    title: 'each(callback)',
    categoryId: 'core',
    parentCategoryId: 'core-access',
    description: '以每一个匹配的元素作为上下文来执行一个函数。每次执行传递给回调函数的 index 值从 0 开始。',
    syntax: '.each(function(index, Element))',
    parameters: [
      { name: 'function(index, Element)', type: 'Function', description: '为每个匹配元素执行的函数，接收元素索引和 DOM 元素作为参数' },
    ],
    returnValue: 'jQuery',
    examples: [
      {
        title: '遍历列表项',
        description: '为每个列表项添加序号',
        html: `<div class="demo-box">
  <ul id="item-list">
    <li>苹果</li>
    <li>香蕉</li>
    <li>橙子</li>
    <li>葡萄</li>
  </ul>
  <button id="btn3">添加序号</button>
</div>`,
        css: `.demo-box { padding: 20px; border: 1px solid #ddd; }
#item-list { list-style: none; padding: 0; }
#item-list li { padding: 10px 15px; margin: 5px 0; background: #f8f9fa; border-radius: 4px; border-left: 3px solid #dee2e6; transition: all 0.3s; }
#item-list li:hover { background: #e9ecef; }
.demo-box button { padding: 8px 16px; background: #007bff; color: white; border: none; cursor: pointer; margin-top: 10px; }`,
        code: `$("#btn3").click(function() {
  $("#item-list li").each(function(index) {
    var itemText = $(this).text();
    $(this).text((index + 1) + ". " + itemText);
    $(this).css("border-left-color", "#007bff");
  });
});`,
        showDemo: true,
      },
    ],
    version: '1.0',
  },
  {
    id: 'size',
    name: 'size()',
    title: 'size()',
    categoryId: 'core',
    parentCategoryId: 'core-access',
    description: 'jQuery 对象中元素的个数。此方法已被废弃，建议使用 .length 属性代替。',
    syntax: '.size()',
    returnValue: 'Number',
    deprecated: true,
    deprecatedNote: '从 jQuery 1.8 开始废弃，请使用 .length 属性代替',
    examples: [
      {
        title: '计算元素个数（已废弃）',
        code: `$(document.body).click(function() {\n  $(this).after("<div>" + $("div").size() + " 个 div</div>");\n});`,
        description: '点击 body 后显示当前 div 元素的数量',
      },
    ],
    version: '1.0',
  },
  {
    id: 'length',
    name: 'length',
    title: 'length',
    categoryId: 'core',
    parentCategoryId: 'core-access',
    description: 'jQuery 对象中元素的个数。',
    syntax: '.length',
    returnValue: 'Number',
    examples: [
      {
        title: '统计元素数量',
        description: '获取页面上元素的个数',
        html: `<div class="demo-box">
  <div class="item">元素 1</div>
  <div class="item">元素 2</div>
  <div class="item">元素 3</div>
  <p id="count-result">点击按钮统计</p>
  <button id="btn-count">统计 .item 数量</button>
</div>`,
        css: `.demo-box { padding: 20px; border: 1px solid #ddd; }
.item { padding: 10px; margin: 5px 0; background: #e3f2fd; border-radius: 4px; }
#count-result { margin: 10px 0; font-weight: bold; color: #007bff; }
.demo-box button { padding: 8px 16px; background: #007bff; color: white; border: none; cursor: pointer; }`,
        code: `$("#btn-count").click(function() {
  var count = $(".item").length;
  $("#count-result").text("共有 " + count + " 个 .item 元素");
});`,
        showDemo: true,
      },
    ],
    version: '1.0',
  },
  {
    id: 'selector',
    name: 'selector',
    title: 'selector',
    categoryId: 'core',
    parentCategoryId: 'core-access',
    description: '返回传给 jQuery() 的原始选择器。此属性已被废弃。',
    syntax: '.selector',
    returnValue: 'String',
    deprecated: true,
    deprecatedNote: '从 jQuery 1.7 开始废弃，不再推荐使用',
    version: '1.0',
  },
  {
    id: 'context',
    name: 'context',
    title: 'context',
    categoryId: 'core',
    parentCategoryId: 'core-access',
    description: '返回传给 jQuery() 的原始 DOM 节点。此属性已被废弃。',
    syntax: '.context',
    returnValue: 'Element',
    deprecated: true,
    deprecatedNote: '从 jQuery 1.10 开始废弃',
    version: '1.0',
  },
  {
    id: 'get-index',
    name: 'get([index])',
    title: 'get([index])',
    categoryId: 'core',
    parentCategoryId: 'core-access',
    description: '通过 jQuery 对象获取对应的 DOM 元素。传入 index 参数则返回指定位置的元素，不传则返回包含所有元素的数组。',
    syntax: '.get([index])',
    parameters: [
      { name: 'index', type: 'Number', optional: true, description: '从 0 开始的整数，表示元素的位置' },
    ],
    returnValue: 'Element, Array',
    examples: [
      {
        title: '获取指定 DOM 元素',
        description: '将 jQuery 对象转为原生 DOM 元素操作',
        html: `<div class="demo-box">
  <p id="p1">第一段</p>
  <p id="p2">第二段</p>
  <p id="p3">第三段</p>
  <button id="btn-dom">获取第二个元素</button>
  <p id="dom-result"></p>
</div>`,
        css: `.demo-box { padding: 20px; border: 1px solid #ddd; }
.demo-box p { margin: 8px 0; padding: 8px; }
.demo-box button { padding: 8px 16px; background: #6f42c1; color: white; border: none; cursor: pointer; margin-top: 10px; }
#dom-result { color: #6f42c1; font-weight: bold; }`,
        code: `$("#btn-dom").click(function() {
  // 通过 get(index) 获取原生 DOM 元素
  var elem = $("p").get(1);
  $("#dom-result").text("原生元素标签名: " + elem.tagName + ", 内容: " + elem.textContent);
});`,
        showDemo: true,
      },
    ],
    version: '1.0',
  },
  {
    id: 'index-selector',
    name: 'index([selector|element])',
    title: 'index([selector|element])',
    categoryId: 'core',
    parentCategoryId: 'core-access',
    description: '从匹配的元素中搜索给定元素的索引值，从 0 开始计数。',
    syntax: '.index([selector|element])',
    parameters: [
      { name: 'selector', type: 'Selector', optional: true, description: '一个选择器或 DOM 元素，用来匹配元素' },
    ],
    returnValue: 'Number',
    examples: [
      {
        title: '获取元素索引',
        description: '查找元素在兄弟元素中的位置',
        html: `<div class="demo-box">
  <ul>
    <li>项目 A</li>
    <li id="target-li">项目 B</li>
    <li>项目 C</li>
    <li>项目 D</li>
  </ul>
  <button id="btn-index">获取项目 B 的索引</button>
  <p id="index-result"></p>
</div>`,
        css: `.demo-box { padding: 20px; border: 1px solid #ddd; }
.demo-box ul { list-style: none; padding: 0; }
.demo-box li { padding: 10px 15px; margin: 5px 0; background: #f8f9fa; border-radius: 4px; cursor: pointer; }
.demo-box li:hover { background: #e9ecef; }
#index-result { margin-top: 10px; color: #007bff; font-weight: bold; }
.demo-box button { padding: 8px 16px; background: #007bff; color: white; border: none; cursor: pointer; margin-top: 10px; }`,
        code: `$("#btn-index").click(function() {
  var idx = $("#target-li").index();
  $("#index-result").text("项目 B 的索引位置是: " + idx);
});`,
        showDemo: true,
      },
    ],
    version: '1.0',
  },
  // ==================== 数据缓存 ====================
  {
    id: 'data-key-value',
    name: 'data([key],[value])',
    title: 'data([key],[value])',
    categoryId: 'core',
    parentCategoryId: 'core-data',
    description: '在元素上存放数据，也可以取出数据。如果传入的是 key-value 对，则设置数据；如果只传入 key，则读取数据。',
    syntax: '.data([key],[value])',
    parameters: [
      { name: 'key', type: 'String', optional: true, description: '存储的数据名' },
      { name: 'value', type: 'Object', optional: true, description: '要存储的数据值' },
    ],
    returnValue: 'jQuery, Object',
    examples: [
      {
        title: '存储和读取数据',
        description: '在元素上存储自定义数据',
        html: `<div class="demo-box">
  <div id="user-card" style="padding: 15px; background: #f0f0f0; cursor: pointer; border-radius: 8px;">
    <h4>用户卡片</h4>
    <p>点击这里查看存储的数据</p>
  </div>
  <p id="data-output"></p>
</div>`,
        css: `.demo-box { padding: 20px; border: 1px solid #ddd; }
#user-card { transition: background 0.3s; }
#user-card:hover { background: #e0e0e0; }
#data-output { margin-top: 15px; padding: 10px; background: #f8f9fa; border-radius: 4px; border-left: 4px solid #007bff; }`,
        code: `// 存储数据
$("#user-card").data("user", {
  name: "张三",
  age: 28,
  city: "北京"
});

// 读取数据
$("#user-card").click(function() {
  var user = $(this).data("user");
  $("#data-output").html(
    "<strong>存储的数据：</strong><br>" +
    "姓名: " + user.name + "<br>" +
    "年龄: " + user.age + "<br>" +
    "城市: " + user.city
  );
});`,
        showDemo: true,
      },
    ],
    version: '1.2.3',
  },
  {
    id: 'removeData-name',
    name: 'removeData([name|list])',
    title: 'removeData([name|list])',
    categoryId: 'core',
    parentCategoryId: 'core-data',
    description: '在元素上移除先前存放的数据。可以移除一个或多个数据项。',
    syntax: '.removeData([name|list])',
    parameters: [
      { name: 'name', type: 'String, Array', optional: true, description: '一个字符串或数组，表示要移除的数据名' },
    ],
    returnValue: 'jQuery',
    version: '1.2.3',
  },
  {
    id: 'jquery-data',
    name: '$.data(ele,[key],[val])',
    title: '$.data(element,[key],[value])',
    categoryId: 'core',
    parentCategoryId: 'core-data',
    description: '在元素上存放或读取数据，返回对应的数据。',
    syntax: 'jQuery.data(element,[key],[value])',
    parameters: [
      { name: 'element', type: 'Element', description: '要关联数据的 DOM 元素' },
      { name: 'key', type: 'String', optional: true, description: '数据名' },
      { name: 'value', type: 'Object', optional: true, description: '要存储的数据值' },
    ],
    returnValue: 'Any',
    version: '1.2.3',
  },
  // ==================== 队列控制 ====================
  {
    id: 'queue-element',
    name: 'queue(e,[q])',
    title: 'queue(element,[queueName])',
    categoryId: 'core',
    parentCategoryId: 'core-queue',
    description: '显示或操作在匹配元素上执行的函数队列。',
    syntax: '.queue([queueName], queue)',
    parameters: [
      { name: 'queueName', type: 'String', optional: true, description: '队列名，默认为 fx（动画队列）' },
      { name: 'queue', type: 'Array, Function', optional: true, description: '用于替换当前队列的函数数组，或一个添加到队列中的函数' },
    ],
    returnValue: 'jQuery',
    version: '1.2',
  },
  {
    id: 'dequeue-queuename',
    name: 'dequeue([queueName])',
    title: 'dequeue([queueName])',
    categoryId: 'core',
    parentCategoryId: 'core-queue',
    description: '从队列最前端移除一个队列函数，并执行它。',
    syntax: '.dequeue([queueName])',
    parameters: [
      { name: 'queueName', type: 'String', optional: true, description: '队列名，默认为 fx' },
    ],
    returnValue: 'jQuery',
    version: '1.2',
  },
  {
    id: 'clearQueue',
    name: 'clearQueue([queueName])',
    title: 'clearQueue([queueName])',
    categoryId: 'core',
    parentCategoryId: 'core-queue',
    description: '清空对象上尚未执行的所有队列。',
    syntax: '.clearQueue([queueName])',
    parameters: [
      { name: 'queueName', type: 'String', optional: true, description: '队列名，默认为 fx' },
    ],
    returnValue: 'jQuery',
    version: '1.4',
  },
  // ==================== 插件机制 ====================
  {
    id: 'jquery-fn-extend',
    name: 'jQuery.fn.extend(object)',
    title: 'jQuery.fn.extend(object)',
    categoryId: 'core',
    parentCategoryId: 'core-plugin',
    description: '扩展 jQuery 元素集来提供新的方法（通常用来制作插件）。',
    syntax: 'jQuery.fn.extend(object)',
    parameters: [
      { name: 'object', type: 'Object', description: '用来合并到 jQuery 原型的对象' },
    ],
    returnValue: 'jQuery',
    examples: [
      {
        title: '创建插件方法',
        description: '为 jQuery 添加自定义方法',
        html: `<div class="demo-box">
  <p id="plugin-text">这段文字将被自定义插件处理</p>
  <button id="btn-plugin">使用自定义插件</button>
</div>`,
        css: `.demo-box { padding: 20px; border: 1px solid #ddd; }
#plugin-text { padding: 15px; background: #fff3cd; border-radius: 8px; margin-bottom: 10px; }
.demo-box button { padding: 8px 16px; background: #ffc107; color: #333; border: none; cursor: pointer; }
.highlight-plugin { background: #d4edda !important; border: 2px solid #28a745 !important; padding: 15px !important; }`,
        code: `// 创建自定义插件
jQuery.fn.highlight = function(color) {
  $(this).css("background", color || "#d4edda")
    .css("transition", "all 0.3s")
    .css("border-radius", "8px");
  return this;
};

$("#btn-plugin").click(function() {
  $("#plugin-text").highlight("#d4edda").text("插件已执行！");
});`,
        showDemo: true,
      },
    ],
    version: '1.0',
  },
  {
    id: 'jquery-extend',
    name: 'jQuery.extend(object)',
    title: 'jQuery.extend(object)',
    categoryId: 'core',
    parentCategoryId: 'core-plugin',
    description: '扩展 jQuery 对象本身。用来在 jQuery 命名空间上增加新函数。',
    syntax: 'jQuery.extend([deep], target, [object1], [objectN])',
    parameters: [
      { name: 'deep', type: 'Boolean', optional: true, description: '如果设为 true，则递归合并（深拷贝）' },
      { name: 'target', type: 'Object', description: '待扩展的对象' },
      { name: 'object1', type: 'Object', optional: true, description: '要合并的对象 1' },
    ],
    returnValue: 'Object',
    examples: [
      {
        title: '合并对象',
        description: '使用 $.extend 合并两个对象',
        html: `<div class="demo-box">
  <p id="obj1">默认配置</p>
  <p id="obj2">自定义配置</p>
  <p id="obj-result"></p>
  <button id="btn-merge">合并对象</button>
</div>`,
        css: `.demo-box { padding: 20px; border: 1px solid #ddd; }
.demo-box p { padding: 8px; margin: 5px 0; background: #f8f9fa; border-radius: 4px; font-family: monospace; }
#obj-result { color: #28a745; font-weight: bold; }
.demo-box button { padding: 8px 16px; background: #28a745; color: white; border: none; cursor: pointer; margin-top: 10px; }`,
        code: `var defaults = { validate: false, limit: 5, name: "默认", theme: "light" };
var options = { validate: true, name: "自定义" };

$("#obj1").text(JSON.stringify(defaults));
$("#obj2").text(JSON.stringify(options));

$("#btn-merge").click(function() {
  var settings = $.extend({}, defaults, options);
  $("#obj-result").text("合并结果: " + JSON.stringify(settings));
});`,
        showDemo: true,
      },
    ],
    version: '1.0',
  },
  // ==================== 多库共存 ====================
  {
    id: 'jquery-noconflict',
    name: 'jQuery.noConflict([ex])',
    title: 'jQuery.noConflict([extreme])',
    categoryId: 'core',
    parentCategoryId: 'core-conflict',
    description: '释放 jQuery 对 $ 变量的控制权，将 $ 的控制权让给第一个实现它的库。',
    syntax: 'jQuery.noConflict([extreme])',
    parameters: [
      { name: 'extreme', type: 'Boolean', optional: true, description: '如果为 true，则同时释放 jQuery 变量的控制权' },
    ],
    returnValue: 'jQuery',
    examples: [
      {
        title: '让出 $ 控制权',
        code: `$.noConflict();\njQuery(document).ready(function($) {\n  // 代码中可以使用 $ 了\n  $("div").hide();\n});`,
        description: '让出 $ 变量的控制权后，在 ready 回调中使用 $',
      },
    ],
    version: '1.0',
  },
];
