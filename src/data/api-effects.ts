/**
 * API 数据文件 - 效果模块
 * 包含动画和效果相关的 API
 * 所有示例均支持演示+代码展示
 */
import type { ApiItem } from '@/types';

export const effectsApiItems: ApiItem[] = [
  // ==================== 基础效果 ====================
  {
    id: 'show',
    name: 'show([s,[e],[fn]])',
    title: 'show([speed,[easing],[fn]])',
    categoryId: 'effects',
    parentCategoryId: 'effects-basic',
    description: '显示匹配的元素。如果元素本身是可见的，则不对其作任何改变。',
    syntax: '.show() / .show(speed, [easing], [callback])',
    parameters: [
      { name: 'speed', type: 'Number, String', optional: true, description: '动画时长（毫秒或 "slow"/"fast"）' },
      { name: 'easing', type: 'String', optional: true, description: '过渡效果，如 "swing"、"linear"' },
      { name: 'callback', type: 'Function', optional: true, description: '动画完成后的回调函数' },
    ],
    returnValue: 'jQuery',
    examples: [
      {
        title: '显示/隐藏元素',
        description: '点击按钮显示或隐藏内容',
        html: `<div class="demo-box">
  <div id="toggle-box" style="padding: 20px; background: #e3f2fd; margin-bottom: 10px; border-radius: 8px;">
    <h4>可切换显示的内容</h4>
    <p>这是一段可以被显示或隐藏的内容。</p>
  </div>
  <button id="show-btn">显示</button>
  <button id="hide-btn">隐藏</button>
  <button id="toggle-btn">切换</button>
</div>`,
        css: `.demo-box { padding: 20px; border: 1px solid #ddd; }
.demo-box button { padding: 8px 16px; margin-right: 10px; background: #007bff; color: white; border: none; cursor: pointer; border-radius: 4px; }
.demo-box button:hover { background: #0056b3; }
#toggle-box { transition: all 0.3s; }`,
        code: `$("#show-btn").click(function() {
  $("#toggle-box").show("slow");
});

$("#hide-btn").click(function() {
  $("#toggle-box").hide("fast");
});

$("#toggle-btn").click(function() {
  $("#toggle-box").toggle(500);
});`,
        showDemo: true,
      },
    ],
    version: '1.0',
  },
  {
    id: 'hide',
    name: 'hide([s,[e],[fn]])',
    title: 'hide([speed,[easing],[fn]])',
    categoryId: 'effects',
    parentCategoryId: 'effects-basic',
    description: '隐藏匹配的元素。',
    syntax: '.hide() / .hide(speed, [easing], [callback])',
    returnValue: 'jQuery',
    version: '1.0',
  },
  {
    id: 'toggle',
    name: 'toggle([s],[e],[fn])',
    title: 'toggle([speed],[easing],[fn])',
    categoryId: 'effects',
    parentCategoryId: 'effects-basic',
    description: '切换元素的显示/隐藏状态。',
    syntax: '.toggle(speed, [easing], [callback])',
    parameters: [
      { name: 'speed', type: 'Number, String', optional: true, description: '动画时长' },
      { name: 'easing', type: 'String', optional: true, description: '过渡效果' },
    ],
    returnValue: 'jQuery',
    version: '1.0',
  },
  // ==================== 滑动效果 ====================
  {
    id: 'slidedown',
    name: 'slideDown([s],[e],[fn])',
    title: 'slideDown([speed],[easing],[fn])',
    categoryId: 'effects',
    parentCategoryId: 'effects-sliding',
    description: '通过高度变化（向下增大）来动态地显示所有匹配的元素。',
    syntax: '.slideDown(speed, [easing], [callback])',
    returnValue: 'jQuery',
    examples: [
      {
        title: '手风琴滑动效果',
        description: '点击标题展开/收起内容',
        html: `<div class="demo-box">
  <div class="accordion">
    <div class="accordion-header" style="padding: 15px; background: #007bff; color: white; cursor: pointer; border-radius: 8px 8px 0 0;">
      <strong>第一部分 ▼</strong>
    </div>
    <div class="accordion-content" style="padding: 15px; background: #f8f9fa; border: 1px solid #dee2e6; border-top: none;">
      <p>这是第一部分的内容。jQuery slideDown 动画使内容平滑展开。</p>
    </div>
    <div class="accordion-header" style="padding: 15px; background: #6c757d; color: white; cursor: pointer; margin-top: 5px; border-radius: 8px 8px 0 0;">
      <strong>第二部分 ▼</strong>
    </div>
    <div class="accordion-content" style="padding: 15px; background: #f8f9fa; border: 1px solid #dee2e6; border-top: none; display: none;">
      <p>这是第二部分的内容，默认隐藏，点击后展开。</p>
    </div>
  </div>
</div>`,
        css: `.demo-box { padding: 20px; border: 1px solid #ddd; }
.accordion-header { transition: background 0.3s; }
.accordion-header:hover { opacity: 0.9; }`,
        code: `$('.accordion-header').click(function() {
  // 收起其他项
  $('.accordion-content').not($(this).next()).slideUp(400);
  // 切换当前项
  $(this).next('.accordion-content').slideToggle(400);
  // 更新箭头方向
  var arrow = $(this).text().includes('▼') ? '▲' : '▼';
  $(this).find('strong').text($(this).text().replace(/[▼▲]/, arrow));
});`,
        showDemo: true,
      },
    ],
    version: '1.0',
  },
  {
    id: 'slideup',
    name: 'slideUp([s],[e],[fn])',
    title: 'slideUp([speed],[easing],[fn])',
    categoryId: 'effects',
    parentCategoryId: 'effects-sliding',
    description: '通过高度变化（向上减小）来动态地隐藏所有匹配的元素。',
    syntax: '.slideUp(speed, [easing], [callback])',
    returnValue: 'jQuery',
    version: '1.0',
  },
  {
    id: 'slidetoggle',
    name: 'slideToggle([s,[e],[fn]])',
    title: 'slideToggle([speed,[easing],[fn]])',
    categoryId: 'effects',
    parentCategoryId: 'effects-sliding',
    description: '通过高度变化来切换所有匹配元素的可见性。',
    syntax: '.slideToggle(speed, [easing], [callback])',
    returnValue: 'jQuery',
    version: '1.0',
  },
  // ==================== 淡入淡出 ====================
  {
    id: 'fadein',
    name: 'fadeIn([s],[e],[fn])',
    title: 'fadeIn([speed],[easing],[fn])',
    categoryId: 'effects',
    parentCategoryId: 'effects-fading',
    description: '通过不透明度的变化来实现所有匹配元素的淡入效果。',
    syntax: '.fadeIn(speed, [easing], [callback])',
    returnValue: 'jQuery',
    examples: [
      {
        title: '淡入淡出效果',
        description: '使用淡入淡出效果显示/隐藏元素',
        html: `<div class="demo-box">
  <div id="fade-box" style="padding: 30px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; text-align: center; border-radius: 8px;">
    <h3>渐变背景卡片</h3>
    <p>这是演示淡入淡出效果的元素</p>
  </div>
  <div style="margin-top: 15px;">
    <button id="fadein-btn">淡入</button>
    <button id="fadeout-btn">淡出</button>
    <button id="fadetoggle-btn">淡入淡出切换</button>
  </div>
</div>`,
        css: `.demo-box { padding: 20px; border: 1px solid #ddd; }
.demo-box button { padding: 10px 20px; margin-right: 10px; background: #28a745; color: white; border: none; cursor: pointer; border-radius: 4px; }
.demo-box button:hover { background: #218838; }`,
        code: `$("#fadein-btn").click(function() {
  $("#fade-box").fadeIn(1000);
});

$("#fadeout-btn").click(function() {
  $("#fade-box").fadeOut("slow");
});

$("#fadetoggle-btn").click(function() {
  $("#fade-box").fadeToggle(800);
});`,
        showDemo: true,
      },
    ],
    version: '1.0',
  },
  {
    id: 'fadeout',
    name: 'fadeOut([s],[e],[fn])',
    title: 'fadeOut([speed],[easing],[fn])',
    categoryId: 'effects',
    parentCategoryId: 'effects-fading',
    description: '通过不透明度的变化来实现所有匹配元素的淡出效果。',
    syntax: '.fadeOut(speed, [easing], [callback])',
    returnValue: 'jQuery',
    version: '1.0',
  },
  {
    id: 'fadeto',
    name: 'fadeTo([[s],o,[e],[fn]])',
    title: 'fadeTo([[speed],opacity,[easing],[fn]])',
    categoryId: 'effects',
    parentCategoryId: 'effects-fading',
    description: '把所有匹配元素的不透明度以渐进方式调整到指定的不透明度。',
    syntax: '.fadeTo(speed, opacity, [easing], [callback])',
    parameters: [
      { name: 'opacity', type: 'Number', description: '要调整到的透明度值（0 到 1）' },
    ],
    returnValue: 'jQuery',
    examples: [
      {
        title: '调整透明度',
        description: '将元素淡出到指定透明度',
        html: `<div class="demo-box">
  <div id="opacity-box" style="padding: 20px; background: #007bff; color: white; text-align: center; border-radius: 8px; margin-bottom: 15px;">
    <h4>透明度演示</h4>
  </div>
  <div style="display: flex; gap: 10px;">
    <button id="op-1">完全不透明</button>
    <button id="op-5">半透明</button>
    <button id="op-0">完全透明</button>
  </div>
</div>`,
        css: `.demo-box { padding: 20px; border: 1px solid #ddd; }
.demo-box button { padding: 8px 16px; background: #6c757d; color: white; border: none; cursor: pointer; border-radius: 4px; }
.demo-box button:hover { background: #5a6268; }`,
        code: `$("#op-1").click(function() {
  $("#opacity-box").fadeTo(500, 1);
});

$("#op-5").click(function() {
  $("#opacity-box").fadeTo(500, 0.5);
});

$("#op-0").click(function() {
  $("#opacity-box").fadeTo(500, 0);
});`,
        showDemo: true,
      },
    ],
    version: '1.0',
  },
  {
    id: 'fadetoggle',
    name: 'fadeToggle([s,[e],[fn]])',
    title: 'fadeToggle([speed,[easing],[fn]])',
    categoryId: 'effects',
    parentCategoryId: 'effects-fading',
    description: '通过不透明度的变化来切换所有匹配元素的淡入和淡出效果。',
    syntax: '.fadeToggle(speed, [easing], [callback])',
    returnValue: 'jQuery',
    version: '1.4.4',
  },
  // ==================== 自定义动画 ====================
  {
    id: 'animate',
    name: 'animate(p,[s],[e],[fn])',
    title: 'animate(properties,[speed],[easing],[fn])',
    categoryId: 'effects',
    parentCategoryId: 'effects-custom',
    description: '用于创建自定义动画的函数。通过 CSS 样式将元素从一个状态改变为另一个状态。',
    syntax: '.animate(properties, [speed], [easing], [callback])',
    parameters: [
      { name: 'properties', type: 'Object', description: '一组包含作为动画属性和终值的 CSS 样式属性' },
      { name: 'speed', type: 'Number, String', optional: true, description: '动画时长' },
      { name: 'easing', type: 'String', optional: true, description: '过渡效果' },
    ],
    returnValue: 'jQuery',
    examples: [
      {
        title: '自定义动画',
        description: '创建复杂的动画效果',
        html: `<div class="demo-box" style="position: relative; height: 200px; overflow: hidden;">
  <div id="animate-box" style="position: absolute; left: 0; top: 50px; width: 80px; height: 80px; background: #ff6b6b; border-radius: 8px; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold;">
    Box
  </div>
  <div style="margin-top: 150px;">
    <button id="move-right">向右移动</button>
    <button id="change-size">改变大小</button>
    <button id="chain-anim">链式动画</button>
    <button id="reset-anim">重置</button>
  </div>
</div>`,
        css: `.demo-box { padding: 20px; border: 1px solid #ddd; }
.demo-box button { padding: 8px 16px; margin-right: 8px; background: #6c757d; color: white; border: none; cursor: pointer; border-radius: 4px; }
.demo-box button:hover { background: #5a6268; }`,
        code: `$("#move-right").click(function() {
  $("#animate-box").animate({ left: "200px" }, 500);
});

$("#change-size").click(function() {
  $("#animate-box").animate({
    width: "120px",
    height: "120px"
  }, 400);
});

$("#chain-anim").click(function() {
  $("#animate-box")
    .animate({ left: "150px" }, 300)
    .animate({ top: "80px" }, 300)
    .animate({ left: "0" }, 300)
    .animate({ top: "50px" }, 300);
});

$("#reset-anim").click(function() {
  $("#animate-box").stop(true).css({
    left: "0",
    top: "50px",
    width: "80px",
    height: "80px"
  });
});`,
        showDemo: true,
      },
    ],
    version: '1.0',
  },
  {
    id: 'stop',
    name: 'stop([c],[j])',
    title: 'stop([clearQueue],[jumpToEnd])',
    categoryId: 'effects',
    parentCategoryId: 'effects-custom',
    description: '停止当前正在运行的动画。',
    syntax: '.stop([clearQueue], [jumpToEnd])',
    parameters: [
      { name: 'clearQueue', type: 'Boolean', optional: true, description: '是否清除动画队列中的后续动画' },
      { name: 'jumpToEnd', type: 'Boolean', optional: true, description: '是否立即完成当前动画' },
    ],
    returnValue: 'jQuery',
    version: '1.7',
  },
  {
    id: 'delay',
    name: 'delay(d,[q])',
    title: 'delay(duration,[queueName])',
    categoryId: 'effects',
    parentCategoryId: 'effects-custom',
    description: '设置一个延时来推迟后续队列中动画的执行。',
    syntax: '.delay(duration, [queueName])',
    parameters: [
      { name: 'duration', type: 'Number', description: '延时时间（毫秒）' },
    ],
    returnValue: 'jQuery',
    version: '1.4',
  },
  {
    id: 'finish',
    name: 'finish([queue])',
    title: 'finish([queueName])',
    categoryId: 'effects',
    parentCategoryId: 'effects-custom',
    description: '停止当前正在运行的动画，并立即将匹配元素设置为其最终值。',
    syntax: '.finish([queueName])',
    returnValue: 'jQuery',
    version: '1.9+',
  },
  // ==================== 动画设置 ====================
  {
    id: 'jquery-fx-off',
    name: 'jQuery.fx.off',
    title: 'jQuery.fx.off',
    categoryId: 'effects',
    parentCategoryId: 'effects-settings',
    description: '关闭页面上的所有动画。设为 true 时立即完成动画，设为 false 则恢复。',
    syntax: 'jQuery.fx.off',
    returnValue: 'Boolean',
    version: '1.3',
  },
  {
    id: 'jquery-fx-interval',
    name: 'jQuery.fx.interval',
    title: 'jQuery.fx.interval',
    categoryId: 'effects',
    parentCategoryId: 'effects-settings',
    description: '设置动画的显示帧速率（毫秒）。默认值为 13ms。',
    syntax: 'jQuery.fx.interval',
    returnValue: 'Number',
    version: '1.3',
  },
];
