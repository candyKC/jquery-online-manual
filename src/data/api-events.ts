/**
 * API 数据文件 - 事件模块
 * 包含事件绑定、委派和触发相关的 API
 */
import type { ApiItem } from '@/types';

export const eventsApiItems: ApiItem[] = [
  // ==================== 页面载入 ====================
  {
    id: 'ready',
    name: 'ready(fn)',
    title: 'ready(fn)',
    categoryId: 'events',
    parentCategoryId: 'events-ready',
    description: '当 DOM 完全加载后执行指定的函数。建议使用 $(document).ready() 或 $(function(){})。',
    syntax: 'jQuery(document).ready(function) / jQuery(function)',
    parameters: [
      { name: 'function', type: 'Function', description: 'DOM 加载完毕后要执行的函数' },
    ],
    returnValue: 'jQuery',
    examples: [
      {
        title: 'DOM 就绪后执行',
        code: `$('#ready-msg').text('DOM 已就绪！').css({color: '#00a896', fontWeight: 'bold'});`,
        html: `<div class="demo-box">
  <p id="ready-msg" style="padding: 15px; background: #f5f5f5; border-radius: 4px; color: #999;">等待 DOM 就绪...</p>
</div>`,
        css: `.demo-box { padding: 20px; }`,
        description: '在 DOM 完全加载后执行代码',
        showDemo: true,
      },
    ],
    version: '1.0',
  },
  // ==================== 事件处理 ====================
  {
    id: 'on',
    name: 'on(eve,[sel],[data],fn)',
    title: 'on(events,[selector],[data],fn)',
    categoryId: 'events',
    parentCategoryId: 'events-handling',
    description: '在选择元素上绑定一个或多个事件的事件处理函数。从 jQuery 1.7 开始，on() 是所有事件绑定方法的推荐替代。',
    syntax: '.on(events[, selector][, data], handler) / .on(events[, selector][, data])',
    parameters: [
      { name: 'events', type: 'String', description: '一个或多个用空格分隔的事件类型和可选的命名空间' },
      { name: 'selector', type: 'String', optional: true, description: '一个选择器字符串，用于过滤触发事件的元素的后代' },
      { name: 'data', type: 'Anything', optional: true, description: '传递给处理函数的数据对象' },
      { name: 'handler', type: 'Function', description: '事件被触发时执行的函数' },
    ],
    returnValue: 'jQuery',
    examples: [
      {
        title: '绑定点击事件',
        code: `$('#on-btn').on('click', function() {
  $('#on-msg').text('点击时间: ' + new Date().toLocaleTimeString()).css('color', '#00a896');
});`,
        html: `<div class="demo-box">
  <p id="on-msg" style="padding: 10px; background: #f5f5f5; border-radius: 4px; color: #999;">点击按钮查看效果</p>
  <button id="on-btn" style="background: #00a896; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer; margin-top: 8px;">点击我</button>
</div>`,
        css: `.demo-box { padding: 20px; }`,
        description: '为元素绑定点击事件',
        showDemo: true,
      },
      {
        title: '事件委派',
        code: `$('#on-list').on('click', 'li', function() {
  $(this).toggleClass('selected');
  $('#on-delegate-msg').text('点击了: ' + $(this).text());
});
$('#on-add-btn').on('click', function() {
  var count = $('#on-list li').length + 1;
  $('#on-list').append('<li style="padding:8px 12px;margin:4px 0;background:#f5f5f5;border-radius:4px;cursor:pointer;">动态项 ' + count + '</li>');
});`,
        html: `<div class="demo-box">
  <ul id="on-list" style="list-style:none;padding:0;">
    <li style="padding:8px 12px;margin:4px 0;background:#f5f5f5;border-radius:4px;cursor:pointer;">列表项 1</li>
    <li style="padding:8px 12px;margin:4px 0;background:#f5f5f5;border-radius:4px;cursor:pointer;">列表项 2</li>
  </ul>
  <button id="on-add-btn" style="background:#6c757d;color:white;border:none;padding:6px 14px;border-radius:4px;cursor:pointer;margin-top:8px;">添加动态项</button>
  <p id="on-delegate-msg" style="margin-top:8px;color:#999;font-size:13px;">点击列表项查看效果</p>
</div>`,
        css: `.demo-box { padding: 20px; }
#on-list li.selected { background: #00a896 !important; color: white; }`,
        description: '通过事件委派绑定事件（动态元素也能响应）',
        showDemo: true,
      },
    ],
    version: '1.7+',
  },
  {
    id: 'off',
    name: 'off(eve,[sel],[fn])',
    title: 'off(events,[selector],[handler])',
    categoryId: 'events',
    parentCategoryId: 'events-handling',
    description: '移除一个事件处理函数。',
    syntax: '.off(events[, selector][, handler])',
    parameters: [
      { name: 'events', type: 'String', description: '一个或多个用空格分隔的事件类型' },
      { name: 'selector', type: 'String', optional: true, description: '一个选择器字符串' },
      { name: 'handler', type: 'Function', optional: true, description: '要移除的函数' },
    ],
    returnValue: 'jQuery',
    examples: [
      {
        title: '移除事件绑定',
        code: `var clickHandler = function() {
  $('#off-msg').text('按钮被点击了！').css('color', '#00a896');
};
$('#off-bind-btn').on('click', clickHandler);
$('#off-remove-btn').on('click', function() {
  $('#off-bind-btn').off('click', clickHandler);
  $('#off-msg').text('点击事件已移除，再点击按钮无效').css('color', 'red');
});`,
        html: `<div class="demo-box">
  <p id="off-msg" style="padding:10px;background:#f5f5f5;border-radius:4px;color:#999;margin-bottom:10px;">先点击左侧按钮，再点击右侧移除</p>
  <button id="off-bind-btn" style="background:#00a896;color:white;border:none;padding:8px 16px;border-radius:4px;cursor:pointer;">点击触发</button>
  <button id="off-remove-btn" style="background:#ff6b6b;color:white;border:none;padding:8px 16px;border-radius:4px;cursor:pointer;margin-left:8px;">移除事件</button>
</div>`,
        css: `.demo-box { padding: 20px; }`,
        description: '移除元素上绑定的事件处理函数',
        showDemo: true,
      },
    ],
    version: '1.7+',
  },
  {
    id: 'bind',
    name: 'bind(type,[data],fn)',
    title: 'bind(type,[data],fn)',
    categoryId: 'events',
    parentCategoryId: 'events-handling',
    description: '为每个匹配元素的特定事件绑定事件处理函数。从 jQuery 3.0 开始已废弃。',
    syntax: '.bind(eventType[, eventData], handler)',
    parameters: [
      { name: 'eventType', type: 'String', description: '包含一个或多个 JavaScript 事件类型的字符串' },
      { name: 'eventData', type: 'Object', optional: true, description: '传递给事件处理函数的数据对象' },
      { name: 'handler', type: 'Function', description: '事件被触发时执行的函数' },
    ],
    returnValue: 'jQuery',
    deprecated: true,
    deprecatedNote: '从 jQuery 3.0 开始废弃，请使用 on() 方法代替',
    version: '1.0',
  },
  {
    id: 'one',
    name: 'one(type,[data],fn)',
    title: 'one(type,[data],fn)',
    categoryId: 'events',
    parentCategoryId: 'events-handling',
    description: '为每个匹配元素的特定事件绑定一个一次性的事件处理函数。',
    syntax: '.one(events[, selector], [data], handler)',
    returnValue: 'jQuery',
    examples: [
      {
        title: '一次性事件',
        code: `$('#one-btn').one('click', function() {
  $('#one-msg').text('事件已触发，再次点击不会响应！').css('color', '#00a896');
});`,
        html: `<div class="demo-box">
  <p id="one-msg" style="padding:10px;background:#f5f5f5;border-radius:4px;color:#999;margin-bottom:10px;">点击按钮只能触发一次</p>
  <button id="one-btn" style="background:#00a896;color:white;border:none;padding:8px 16px;border-radius:4px;cursor:pointer;">点击我（仅一次）</button>
</div>`,
        css: `.demo-box { padding: 20px; }`,
        description: '绑定一次性事件处理函数',
        showDemo: true,
      },
    ],
    version: '1.1',
  },
  {
    id: 'trigger',
    name: 'trigger(type,[data])',
    title: 'trigger(type,[data])',
    categoryId: 'events',
    parentCategoryId: 'events-handling',
    description: '在每一个匹配的元素上触发某类事件。',
    syntax: '.trigger(eventType[, extraParameters])',
    parameters: [
      { name: 'eventType', type: 'String, Event, Object', description: '包含 JavaScript 事件类型的字符串或自定义事件对象' },
      { name: 'extraParameters', type: 'Array', optional: true, description: '传递给事件处理函数的额外参数数组' },
    ],
    returnValue: 'jQuery',
    examples: [
      {
        title: '触发自定义事件',
        code: `$('#trigger-btn').on('myEvent', function(e, data) {
  $('#trigger-msg').text('自定义事件触发，数据: ' + data).css('color', '#00a896');
});
$('#trigger-btn').trigger('myEvent', 'Hello jQuery!');`,
        html: `<div class="demo-box">
  <p id="trigger-msg" style="padding:10px;background:#f5f5f5;border-radius:4px;color:#999;margin-bottom:10px;">点击按钮触发自定义事件</p>
  <button id="trigger-btn" style="background:#00a896;color:white;border:none;padding:8px 16px;border-radius:4px;cursor:pointer;">触发 myEvent</button>
</div>`,
        css: `.demo-box { padding: 20px; }`,
        description: '绑定并触发一个自定义事件',
        showDemo: true,
      },
    ],
    version: '1.0',
  },
  {
    id: 'triggerhandler',
    name: 'triggerHandler(type,[data])',
    title: 'triggerHandler(type,[data])',
    categoryId: 'events',
    parentCategoryId: 'events-handling',
    description: '这个特别的方法将会触发指定的事件类型上所有绑定的处理函数，但不会执行浏览器默认行为。',
    syntax: '.triggerHandler(eventType[, extraParameters])',
    returnValue: 'Object',
    version: '1.0',
  },
  {
    id: 'unbind',
    name: 'unbind(t,[d|f])',
    title: 'unbind(type,[data|fn])',
    categoryId: 'events',
    parentCategoryId: 'events-handling',
    description: 'bind() 的反向操作，从每一个匹配的元素中删除绑定的事件。',
    syntax: '.unbind([eventType], [handler])',
    deprecated: true,
    deprecatedNote: '从 jQuery 3.0 开始废弃，请使用 off() 方法代替',
    version: '1.0',
  },
  // ==================== 事件切换 ====================
  {
    id: 'hover',
    name: 'hover([over,]out)',
    title: 'hover([over,]out)',
    categoryId: 'events',
    parentCategoryId: 'events-toggle',
    description: '一个模仿悬停事件（鼠标移入移出）的方法。这是 mouseenter 和 mouseleave 两个方法的组合。',
    syntax: '.hover(handlerIn, handlerOut) / .hover(handlerInOut)',
    parameters: [
      { name: 'handlerIn', type: 'Function', description: '鼠标移入时触发的函数' },
      { name: 'handlerOut', type: 'Function', description: '鼠标移出时触发的函数' },
    ],
    returnValue: 'jQuery',
    examples: [
      {
        title: '悬停效果',
        code: `$('#hover-box').hover(
  function() {
    $(this).css({background: '#00a896', color: 'white'});
    $('#hover-msg').text('mouseenter 触发').css('color', '#00a896');
  },
  function() {
    $(this).css({background: '#f5f5f5', color: '#333'});
    $('#hover-msg').text('mouseleave 触发').css('color', 'red');
  }
);`,
        html: `<div class="demo-box">
  <div id="hover-box" style="padding:30px;background:#f5f5f5;border:2px solid #ddd;border-radius:8px;text-align:center;transition:all 0.3s;cursor:pointer;">把鼠标移到这里</div>
  <p id="hover-msg" style="margin-top:10px;color:#999;">鼠标移入/移出上方区域</p>
</div>`,
        css: `.demo-box { padding: 20px; }`,
        description: '鼠标移入移出效果',
        showDemo: true,
      },
    ],
    version: '1.0',
  },
  // ==================== 鼠标事件 ====================
  {
    id: 'click',
    name: 'click([[data],fn])',
    title: 'click([[data],fn])',
    categoryId: 'events',
    parentCategoryId: 'events-mouse',
    description: '触发每一个匹配元素的 click 事件，或绑定一个 click 事件处理函数。',
    syntax: '.click(handler) / .click([eventData], handler) / .click()',
    parameters: [
      { name: 'handler', type: 'Function', description: '每次点击时执行的函数' },
    ],
    returnValue: 'jQuery',
    examples: [
      {
        title: '绑定点击事件',
        code: `var count = 0;
$('#click-btn').click(function() {
  count++;
  $('#click-target').slideToggle(300);
  $('#click-msg').text('已点击 ' + count + ' 次').css('color', '#00a896');
});`,
        html: `<div class="demo-box">
  <p id="click-target" style="padding:15px;background:#e3f2fd;border-radius:4px;margin-bottom:10px;">我会显示/隐藏</p>
  <button id="click-btn" style="background:#00a896;color:white;border:none;padding:8px 16px;border-radius:4px;cursor:pointer;">点击切换</button>
  <p id="click-msg" style="margin-top:10px;color:#999;font-size:13px;"></p>
</div>`,
        css: `.demo-box { padding: 20px; }`,
        description: '点击按钮切换元素显示/隐藏',
        showDemo: true,
      },
    ],
    version: '1.0',
  },
  {
    id: 'dblclick',
    name: 'dblclick([[data],fn])',
    title: 'dblclick([[data],fn])',
    categoryId: 'events',
    parentCategoryId: 'events-mouse',
    description: '触发每一个匹配元素的 dblclick 事件，或绑定一个双击事件处理函数。',
    syntax: '.dblclick(handler) / .dblclick()',
    returnValue: 'jQuery',
    examples: [
      {
        title: '双击事件',
        code: `$('#dblclick-box').dblclick(function() {
  $(this).toggleClass('dbl-active');
  $('#dblclick-msg').text('双击触发！').css('color', '#00a896');
});`,
        html: `<div class="demo-box">
  <div id="dblclick-box" style="padding:20px;background:#f5f5f5;border:2px solid #ddd;border-radius:8px;text-align:center;cursor:pointer;transition:all 0.3s;">双击我</div>
  <p id="dblclick-msg" style="margin-top:10px;color:#999;font-size:13px;"></p>
</div>`,
        css: `.demo-box { padding: 20px; }
.dbl-active { background: #00a896 !important; color: white !important; border-color: #008c7d !important; }`,
        description: '双击元素切换样式',
        showDemo: true,
      },
    ],
    version: '1.0',
  },
  {
    id: 'mousedown',
    name: 'mousedown([[data],fn])',
    title: 'mousedown([[data],fn])',
    categoryId: 'events',
    parentCategoryId: 'events-mouse',
    description: '当鼠标指针移动到元素上方，并按下鼠标按键时触发。',
    syntax: '.mousedown(handler)',
    returnValue: 'jQuery',
    examples: [
      {
        title: '鼠标按下事件',
        code: `$('#mousedown-box').mousedown(function() {
  $(this).css('background', '#00a896');
  $('#mousedown-msg').text('鼠标按下了').css('color', '#00a896');
}).mouseup(function() {
  $(this).css('background', '#f5f5f5');
  $('#mousedown-msg').text('鼠标释放了').css('color', '#999');
});`,
        html: `<div class="demo-box">
  <div id="mousedown-box" style="padding:20px;background:#f5f5f5;border:2px solid #ddd;border-radius:8px;text-align:center;cursor:pointer;transition:background 0.2s;">按住鼠标不放</div>
  <p id="mousedown-msg" style="margin-top:10px;color:#999;font-size:13px;"></p>
</div>`,
        css: `.demo-box { padding: 20px; }`,
        description: '鼠标按下/释放事件',
        showDemo: true,
      },
    ],
    version: '1.0',
  },
  {
    id: 'mouseenter',
    name: 'mouseenter([[data],fn])',
    title: 'mouseenter([[data],fn])',
    categoryId: 'events',
    parentCategoryId: 'events-mouse',
    description: '当鼠标指针穿过元素时触发。与 mouseover 不同，mouseenter 不会冒泡。',
    syntax: '.mouseenter(handler)',
    returnValue: 'jQuery',
    version: '1.0',
  },
  {
    id: 'mouseleave',
    name: 'mouseleave([[data],fn])',
    title: 'mouseleave([[data],fn])',
    categoryId: 'events',
    parentCategoryId: 'events-mouse',
    description: '当鼠标指针离开元素时触发。与 mouseout 不同，mouseleave 不会冒泡。',
    syntax: '.mouseleave(handler)',
    returnValue: 'jQuery',
    version: '1.0',
  },
  {
    id: 'mousemove',
    name: 'mousemove([[data],fn])',
    title: 'mousemove([[data],fn])',
    categoryId: 'events',
    parentCategoryId: 'events-mouse',
    description: '当鼠标指针在指定的元素中移动时触发。',
    syntax: '.mousemove(handler)',
    returnValue: 'jQuery',
    examples: [
      {
        title: '跟踪鼠标位置',
        code: `$('#mousemove-box').mousemove(function(e) {
  var offset = $(this).offset();
  var x = e.pageX - offset.left;
  var y = e.pageY - offset.top;
  $('#mousemove-msg').text('X: ' + Math.round(x) + ', Y: ' + Math.round(y));
});`,
        html: `<div class="demo-box">
  <div id="mousemove-box" style="padding:30px;background:#f5f5f5;border:2px solid #ddd;border-radius:8px;text-align:center;">在区域内移动鼠标</div>
  <p id="mousemove-msg" style="margin-top:10px;color:#666;font-family:monospace;font-size:13px;"></p>
</div>`,
        css: `.demo-box { padding: 20px; }`,
        description: '跟踪鼠标在元素内的位置',
        showDemo: true,
      },
    ],
    version: '1.0',
  },
  {
    id: 'mouseout',
    name: 'mouseout([[data],fn])',
    title: 'mouseout([[data],fn])',
    categoryId: 'events',
    parentCategoryId: 'events-mouse',
    description: '当鼠标指针从元素上移开时触发。',
    syntax: '.mouseout(handler)',
    returnValue: 'jQuery',
    version: '1.0',
  },
  {
    id: 'mouseover',
    name: 'mouseover([[data],fn])',
    title: 'mouseover([[data],fn])',
    categoryId: 'events',
    parentCategoryId: 'events-mouse',
    description: '当鼠标指针位于元素上方时触发。',
    syntax: '.mouseover(handler)',
    returnValue: 'jQuery',
    version: '1.0',
  },
  {
    id: 'mouseup',
    name: 'mouseup([[data],fn])',
    title: 'mouseup([[data],fn])',
    categoryId: 'events',
    parentCategoryId: 'events-mouse',
    description: '当在元素上释放鼠标按钮时触发。',
    syntax: '.mouseup(handler)',
    returnValue: 'jQuery',
    version: '1.0',
  },
  // ==================== 键盘事件 ====================
  {
    id: 'keydown',
    name: 'keydown([[data],fn])',
    title: 'keydown([[data],fn])',
    categoryId: 'events',
    parentCategoryId: 'events-keyboard',
    description: '当键盘或按钮被按下时触发。',
    syntax: '.keydown(handler)',
    returnValue: 'jQuery',
    examples: [
      {
        title: '键盘按下事件',
        code: `$('#keydown-input').keydown(function(e) {
  var keyName = e.key || String.fromCharCode(e.keyCode);
  $('#keydown-msg').text('按键: ' + keyName + ' (keyCode: ' + e.keyCode + ')').css('color', '#00a896');
  if (e.keyCode === 13) {
    $('#keydown-msg').text('回车键被按下！').css('color', 'red');
  }
});`,
        html: `<div class="demo-box">
  <input id="keydown-input" type="text" placeholder="在这里按键..." style="padding:8px 12px;width:200px;border:2px solid #ddd;border-radius:4px;">
  <p id="keydown-msg" style="margin-top:10px;color:#999;font-size:13px;">按键信息将显示在这里</p>
</div>`,
        css: `.demo-box { padding: 20px; }`,
        description: '监听键盘按键事件',
        showDemo: true,
      },
    ],
    version: '1.0',
  },
  {
    id: 'keypress',
    name: 'keypress([[data],fn])',
    title: 'keypress([[data],fn])',
    categoryId: 'events',
    parentCategoryId: 'events-keyboard',
    description: '当键盘或按钮被按下时触发（会持续触发）。',
    syntax: '.keypress(handler)',
    returnValue: 'jQuery',
    version: '1.0',
  },
  {
    id: 'keyup',
    name: 'keyup([[data],fn])',
    title: 'keyup([[data],fn])',
    categoryId: 'events',
    parentCategoryId: 'events-keyboard',
    description: '当按钮被松开时触发。',
    syntax: '.keyup(handler)',
    returnValue: 'jQuery',
    version: '1.0',
  },
  // ==================== 表单事件 ====================
  {
    id: 'blur',
    name: 'blur([[data],fn])',
    title: 'blur([[data],fn])',
    categoryId: 'events',
    parentCategoryId: 'events-form',
    description: '当元素失去焦点时触发。',
    syntax: '.blur(handler) / .blur()',
    returnValue: 'jQuery',
    examples: [
      {
        title: '失去焦点事件',
        code: `$('#blur-input').blur(function() {
  var val = $(this).val();
  if (val === '') {
    $('#blur-msg').text('请输入内容！').css('color', 'red');
    $(this).css('border-color', 'red');
  } else {
    $('#blur-msg').text('输入有效: ' + val).css('color', '#00a896');
    $(this).css('border-color', '#00a896');
  }
});`,
        html: `<div class="demo-box">
  <input id="blur-input" type="text" placeholder="输入后点击其他地方..." style="padding:8px 12px;width:200px;border:2px solid #ddd;border-radius:4px;outline:none;">
  <p id="blur-msg" style="margin-top:10px;color:#999;font-size:13px;"></p>
</div>`,
        css: `.demo-box { padding: 20px; }`,
        description: '输入框失去焦点时验证',
        showDemo: true,
      },
    ],
    version: '1.0',
  },
  {
    id: 'change',
    name: 'change([[data],fn])',
    title: 'change([[data],fn])',
    categoryId: 'events',
    parentCategoryId: 'events-form',
    description: '当元素的值发生改变时触发。适用于文本域、文本框、选择框等。',
    syntax: '.change(handler) / .change()',
    returnValue: 'jQuery',
    examples: [
      {
        title: '监听 select 变化',
        code: `$('#change-select').change(function() {
  var selected = $('#change-select option:selected').text();
  $('#change-msg').text('你选择了: ' + selected).css('color', '#00a896');
});`,
        html: `<div class="demo-box">
  <select id="change-select" style="padding:8px;width:150px;border:2px solid #ddd;border-radius:4px;">
    <option value="">请选择</option>
    <option value="apple">苹果</option>
    <option value="banana">香蕉</option>
    <option value="orange">橙子</option>
  </select>
  <p id="change-msg" style="margin-top:10px;color:#999;font-size:13px;">选择一项查看变化</p>
</div>`,
        css: `.demo-box { padding: 20px; }`,
        description: '监听下拉框选项变化',
        showDemo: true,
      },
    ],
    version: '1.0',
  },
  {
    id: 'focus',
    name: 'focus([[data],fn])',
    title: 'focus([[data],fn])',
    categoryId: 'events',
    parentCategoryId: 'events-form',
    description: '当元素获得焦点时触发。',
    syntax: '.focus(handler) / .focus()',
    returnValue: 'jQuery',
    examples: [
      {
        title: '获得焦点事件',
        code: `$('#focus-input').focus(function() {
  $(this).css({'border-color': '#00a896', 'box-shadow': '0 0 5px rgba(0,168,150,0.3)'});
  $('#focus-msg').text('输入框获得焦点').css('color', '#00a896');
}).blur(function() {
  $(this).css({'border-color': '#ddd', 'box-shadow': 'none'});
  $('#focus-msg').text('输入框失去焦点');
});`,
        html: `<div class="demo-box">
  <input id="focus-input" type="text" placeholder="点击输入框获得焦点..." style="padding:8px 12px;width:200px;border:2px solid #ddd;border-radius:4px;outline:none;transition:all 0.3s;">
  <p id="focus-msg" style="margin-top:10px;color:#999;font-size:13px;"></p>
</div>`,
        css: `.demo-box { padding: 20px; }`,
        description: '输入框获得/失去焦点效果',
        showDemo: true,
      },
    ],
    version: '1.0',
  },
  {
    id: 'focusin',
    name: 'focusin([[data],fn])',
    title: 'focusin([[data],fn])',
    categoryId: 'events',
    parentCategoryId: 'events-form',
    description: '当元素或其任意后代元素获得焦点时触发。与 focus 不同，focusin 会冒泡。',
    syntax: '.focusin(handler)',
    returnValue: 'jQuery',
    version: '1.0',
  },
  {
    id: 'focusout',
    name: 'focusout([[data],fn])',
    title: 'focusout([[data],fn])',
    categoryId: 'events',
    parentCategoryId: 'events-form',
    description: '当元素或其任意后代元素失去焦点时触发。',
    syntax: '.focusout(handler)',
    returnValue: 'jQuery',
    version: '1.0',
  },
  {
    id: 'select',
    name: 'select([[data],fn])',
    title: 'select([[data],fn])',
    categoryId: 'events',
    parentCategoryId: 'events-form',
    description: '当用户选中 textarea 或 input[type=text] 中的文本时触发。',
    syntax: '.select(handler)',
    returnValue: 'jQuery',
    examples: [
      {
        title: '文本选中事件',
        code: `$('#select-input').select(function() {
  $('#select-msg').text('文本被选中了！').css('color', '#00a896');
});`,
        html: `<div class="demo-box">
  <input id="select-input" type="text" value="选中这段文字试试" style="padding:8px 12px;width:200px;border:2px solid #ddd;border-radius:4px;">
  <p id="select-msg" style="margin-top:10px;color:#999;font-size:13px;">选中输入框中的文字</p>
</div>`,
        css: `.demo-box { padding: 20px; }`,
        description: '选中文本时触发事件',
        showDemo: true,
      },
    ],
    version: '1.0',
  },
  {
    id: 'submit',
    name: 'submit([[data],fn])',
    title: 'submit([[data],fn])',
    categoryId: 'events',
    parentCategoryId: 'events-form',
    description: '当提交表单时触发。',
    syntax: '.submit(handler) / .submit()',
    returnValue: 'jQuery',
    examples: [
      {
        title: '阻止表单提交',
        code: `$('#demo-form').submit(function(event) {
  event.preventDefault();
  var val = $('#form-input').val();
  if (val.trim() === '') {
    $('#submit-msg').text('请输入内容！').css('color', 'red');
  } else {
    $('#submit-msg').text('提交被阻止，但数据有效: ' + val).css('color', '#00a896');
  }
});`,
        html: `<div class="demo-box">
  <form id="demo-form" style="padding:15px;background:#f5f5f5;border-radius:4px;">
    <input id="form-input" type="text" placeholder="输入内容..." style="padding:8px 12px;border:1px solid #ddd;border-radius:4px;margin-right:8px;">
    <button type="submit" style="background:#00a896;color:white;border:none;padding:8px 16px;border-radius:4px;cursor:pointer;">提交</button>
  </form>
  <p id="submit-msg" style="margin-top:10px;color:#999;font-size:13px;"></p>
</div>`,
        css: `.demo-box { padding: 20px; }`,
        description: '阻止表单的默认提交行为并验证',
        showDemo: true,
      },
    ],
    version: '1.0',
  },
];
