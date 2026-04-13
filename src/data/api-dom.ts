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
        code: `$('#append-target').append('<span style="color: #00a896; margin-left: 8px;">✓ 已追加</span>');
$('#append-msg').text('内容已追加到段落末尾').css('color', 'green');`,
        html: `<div class="demo-box">
  <p id="append-target" style="padding: 10px; background: #f5f5f5; border-radius: 4px;">这是一个段落 →</p>
  <p id="append-msg" style="margin-top: 10px; color: #666;"></p>
  <button id="append-btn">追加内容</button>
</div>`,
        css: `.demo-box { padding: 20px; }
.demo-box button { 
  background: #00a896; color: white; border: none; 
  padding: 8px 16px; border-radius: 4px; cursor: pointer;
  margin-top: 10px;
}
.demo-box button:hover { background: #008c7d; }`,
        description: '向元素内部追加 HTML 内容',
        showDemo: true,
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
        code: `$('<span style="color: #00a896; font-weight: bold;"> 新元素!</span>').appendTo('#appendto-target');
$('#appendto-msg').text('新元素已追加').css('color', 'green');`,
        html: `<div class="demo-box">
  <p id="appendto-target" style="padding: 10px; background: #f5f5f5; border-radius: 4px;">目标段落</p>
  <p id="appendto-msg" style="margin-top: 10px; color: #666;"></p>
  <button id="appendto-btn">创建并追加元素</button>
</div>`,
        css: `.demo-box { padding: 20px; }
.demo-box button { 
  background: #00a896; color: white; border: none; 
  padding: 8px 16px; border-radius: 4px; cursor: pointer;
  margin-top: 10px;
}
.demo-box button:hover { background: #008c7d; }`,
        description: '创建新元素并追加到目标元素',
        showDemo: true,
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
        code: `$('#prepend-target').prepend('<span style="color: #00a896; margin-right: 8px;">✓ 已前置</span>');
$('#prepend-msg').text('内容已前置到段落开头').css('color', 'green');`,
        html: `<div class="demo-box">
  <p id="prepend-target" style="padding: 10px; background: #f5f5f5; border-radius: 4px;">← 这是一个段落</p>
  <p id="prepend-msg" style="margin-top: 10px; color: #666;"></p>
  <button id="prepend-btn">前置内容</button>
</div>`,
        css: `.demo-box { padding: 20px; }
.demo-box button { 
  background: #00a896; color: white; border: none; 
  padding: 8px 16px; border-radius: 4px; cursor: pointer;
  margin-top: 10px;
}
.demo-box button:hover { background: #008c7d; }`,
        description: '向元素内部前置 HTML 内容',
        showDemo: true,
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
        code: `$('#after-target').after('<div style="margin: 8px 0; padding: 8px; background: #e8f5e9; border-radius: 4px; color: #4caf50;">✓ 在后面插入的内容</div>');
$('#after-msg').text('内容已插入到目标元素后面').css('color', 'green');`,
        html: `<div class="demo-box">
  <p id="after-target" style="padding: 10px; background: #f5f5f5; border-radius: 4px;">目标元素</p>
  <p id="after-msg" style="margin-top: 10px; color: #666;"></p>
  <button id="after-btn">在后面插入</button>
</div>`,
        css: `.demo-box { padding: 20px; }
.demo-box button { 
  background: #00a896; color: white; border: none; 
  padding: 8px 16px; border-radius: 4px; cursor: pointer;
  margin-top: 10px;
}
.demo-box button:hover { background: #008c7d; }`,
        description: '在元素后面插入内容',
        showDemo: true,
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
        code: `$('#wrap-target').wrap('<div class="wrapper-box" style="border: 2px dashed #00a896; padding: 10px; border-radius: 8px; margin: 8px 0;"></div>');
$('#wrap-msg').text('元素已被包裹').css('color', 'green');`,
        html: `<div class="demo-box">
  <p id="wrap-target" style="padding: 10px; background: #f5f5f5; border-radius: 4px;">要被包裹的元素</p>
  <p id="wrap-msg" style="margin-top: 10px; color: #666;"></p>
  <button id="wrap-btn">包裹元素</button>
</div>`,
        css: `.demo-box { padding: 20px; }
.demo-box .wrapper-box { background: #e0f7fa; }
.demo-box button { 
  background: #00a896; color: white; border: none; 
  padding: 8px 16px; border-radius: 4px; cursor: pointer;
  margin-top: 10px;
}
.demo-box button:hover { background: #008c7d; }`,
        description: '用 HTML 结构包裹元素',
        showDemo: true,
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
        code: `$('#empty-target').empty();
$('#empty-msg').text('元素内容已清空').css('color', 'red');`,
        html: `<div class="demo-box">
  <div id="empty-target" style="padding: 15px; background: #f5f5f5; border-radius: 4px; min-height: 50px;">
    <b>加粗文本</b>
    <span style="color: #00a896;"> 彩色文本</span>
    <p>嵌套段落</p>
  </div>
  <p id="empty-msg" style="margin-top: 10px; color: #666;"></p>
  <button id="empty-btn">清空内容</button>
</div>`,
        css: `.demo-box { padding: 20px; }
.demo-box button { 
  background: #ff6b6b; color: white; border: none; 
  padding: 8px 16px; border-radius: 4px; cursor: pointer;
  margin-top: 10px;
}
.demo-box button:hover { background: #ff5252; }`,
        description: '清空元素的所有子节点',
        showDemo: true,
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
        code: `$('#remove-target').remove();
$('#remove-msg').text('元素已从 DOM 中移除').css('color', 'red');`,
        html: `<div class="demo-box">
  <div id="remove-target" style="padding: 15px; background: #fff3cd; border: 2px solid #ffc107; border-radius: 4px;">
    这个元素将被移除
  </div>
  <p id="remove-msg" style="margin-top: 10px; color: #666;"></p>
  <button id="remove-btn">移除元素</button>
</div>`,
        css: `.demo-box { padding: 20px; }
.demo-box button { 
  background: #ff6b6b; color: white; border: none; 
  padding: 8px 16px; border-radius: 4px; cursor: pointer;
  margin-top: 10px;
}
.demo-box button:hover { background: #ff5252; }`,
        description: '从 DOM 中移除元素',
        showDemo: true,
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
        code: `var $clone = $('#clone-source').clone();
$clone.attr('id', 'clone-target').css('background', '#e3f2fd');
$('#clone-container').append($clone);
$('#clone-msg').text('元素已克隆').css('color', 'green');`,
        html: `<div class="demo-box">
  <div id="clone-container">
    <div id="clone-source" style="padding: 10px; background: #fff3cd; border-radius: 4px; margin-bottom: 8px;">
      原始元素
    </div>
  </div>
  <p id="clone-msg" style="margin-top: 10px; color: #666;"></p>
  <button id="clone-btn">克隆元素</button>
</div>`,
        css: `.demo-box { padding: 20px; }
.demo-box button { 
  background: #00a896; color: white; border: none; 
  padding: 8px 16px; border-radius: 4px; cursor: pointer;
  margin-top: 10px;
}
.demo-box button:hover { background: #008c7d; }`,
        description: '克隆元素并添加到容器',
        showDemo: true,
      },
    ],
    version: '1.0',
  },
];
