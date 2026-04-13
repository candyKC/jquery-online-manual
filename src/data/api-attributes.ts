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
        code: `var title = $('#demo-img').attr('title');
$('#result').text('图片标题: ' + title);`,
        html: `<div class="demo-box">
  <img id="demo-img" src="https://via.placeholder.com/100" title="jQuery Logo" alt="Logo">
  <p id="result" style="margin-top: 10px; color: #666;">点击按钮获取标题</p>
  <button id="get-attr-btn">获取 title 属性</button>
</div>`,
        css: `.demo-box { padding: 20px; }
.demo-box img { border: 2px solid #ddd; border-radius: 4px; }
.demo-box button { 
  background: #00a896; color: white; border: none; 
  padding: 8px 16px; border-radius: 4px; cursor: pointer;
  margin-top: 10px;
}
.demo-box button:hover { background: #008c7d; }`,
        description: '获取图片的 title 属性',
        showDemo: true,
      },
      {
        title: '设置属性值',
        code: `$('#demo-img2').attr('alt', 'jQuery Logo Updated');
$('#result2').text('已更新 alt 属性').css('color', 'green');`,
        html: `<div class="demo-box">
  <img id="demo-img2" src="https://via.placeholder.com/100" alt="原始描述">
  <p id="result2" style="margin-top: 10px; color: #666;">点击按钮设置 alt</p>
  <button id="set-attr-btn">设置 alt 属性</button>
</div>`,
        css: `.demo-box { padding: 20px; }
.demo-box img { border: 2px solid #ddd; border-radius: 4px; }
.demo-box button { 
  background: #00a896; color: white; border: none; 
  padding: 8px 16px; border-radius: 4px; cursor: pointer;
  margin-top: 10px;
}
.demo-box button:hover { background: #008c7d; }`,
        description: '为图片设置 alt 属性',
        showDemo: true,
      },
      {
        title: '同时设置多个属性',
        code: `$('#demo-img3').attr({
  src: 'https://via.placeholder.com/150/00a896/ffffff?text=jQuery',
  alt: 'jQuery Logo',
  title: 'jQuery API 手册'
});
$('#result3').text('已设置多个属性').css('color', 'green');`,
        html: `<div class="demo-box">
  <img id="demo-img3" src="https://via.placeholder.com/100" alt="默认">
  <p id="result3" style="margin-top: 10px; color: #666;">点击按钮更新多个属性</p>
  <button id="set-multi-btn">设置多个属性</button>
</div>`,
        css: `.demo-box { padding: 20px; }
.demo-box img { border: 2px solid #ddd; border-radius: 4px; transition: all 0.3s; }
.demo-box button { 
  background: #00a896; color: white; border: none; 
  padding: 8px 16px; border-radius: 4px; cursor: pointer;
  margin-top: 10px;
}
.demo-box button:hover { background: #008c7d; }`,
        description: '一次性为图片设置多个属性',
        showDemo: true,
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
        code: `$('#demo-input').removeAttr('disabled');
$('#demo-input').attr('placeholder', '现在可以输入了！').css('border-color', 'green');
$('#remove-msg').text('已移除 disabled 属性').css('color', 'green');`,
        html: `<div class="demo-box">
  <input id="demo-input" type="text" disabled value="初始禁用状态">
  <p id="remove-msg" style="margin-top: 10px; color: #666;">输入框当前被禁用</p>
  <button id="remove-attr-btn">移除 disabled 属性</button>
</div>`,
        css: `.demo-box { padding: 20px; }
.demo-box input { 
  padding: 8px 12px; border: 2px solid #ddd; border-radius: 4px; 
  width: 200px;
}
.demo-box input:disabled { background: #f5f5f5; color: #999; }
.demo-box button { 
  background: #ff6b6b; color: white; border: none; 
  padding: 8px 16px; border-radius: 4px; cursor: pointer;
  margin-top: 10px;
}
.demo-box button:hover { background: #ff5252; }`,
        description: '移除输入框的 disabled 属性',
        showDemo: true,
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
        code: `var isChecked = $('#demo-checkbox').prop('checked');
$('#prop-result').text('选中状态: ' + isChecked).css('color', isChecked ? 'green' : 'red');`,
        html: `<div class="demo-box">
  <label style="display: flex; align-items: center; gap: 8px; margin-bottom: 10px;">
    <input id="demo-checkbox" type="checkbox" checked> 勾选我
  </label>
  <p id="prop-result" style="color: #666;">点击按钮获取状态</p>
  <button id="get-prop-btn">获取 checked 属性</button>
</div>`,
        css: `.demo-box { padding: 20px; }
.demo-box input[type="checkbox"] { width: 18px; height: 18px; cursor: pointer; }
.demo-box button { 
  background: #00a896; color: white; border: none; 
  padding: 8px 16px; border-radius: 4px; cursor: pointer;
  margin-top: 10px;
}
.demo-box button:hover { background: #008c7d; }`,
        description: '获取复选框的选中状态',
        showDemo: true,
      },
      {
        title: '设置 checkbox 状态',
        code: `$('#demo-checkbox2').prop('checked', true);
$('#prop-result2').text('已设置为选中').css('color', 'green');`,
        html: `<div class="demo-box">
  <label style="display: flex; align-items: center; gap: 8px; margin-bottom: 10px;">
    <input id="demo-checkbox2" type="checkbox"> 勾选我
  </label>
  <p id="prop-result2" style="color: #666;">点击按钮设置选中</p>
  <button id="set-prop-btn">设置 checked 为 true</button>
</div>`,
        css: `.demo-box { padding: 20px; }
.demo-box input[type="checkbox"] { width: 18px; height: 18px; cursor: pointer; }
.demo-box button { 
  background: #00a896; color: white; border: none; 
  padding: 8px 16px; border-radius: 4px; cursor: pointer;
  margin-top: 10px;
}
.demo-box button:hover { background: #008c7d; }`,
        description: '设置复选框的选中状态',
        showDemo: true,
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
        code: `var $p = $('#demo-p');
$p.prop('customData', {name: 'test'});
var before = $p.prop('customData');
$('#before-text').text('移除前: ' + (before ? '有数据' : '无数据'));
$p.removeProp('customData');
var after = $p.prop('customData');
$('#after-text').text('移除后: ' + (after ? '有数据' : '无数据')).css('color', 'green');`,
        html: `<div class="demo-box">
  <p id="demo-p">这是一个段落元素</p>
  <p id="before-text" style="color: #666; margin-top: 10px;">点击按钮查看效果</p>
  <p id="after-text" style="color: #666;"></p>
  <button id="remove-prop-btn">移除自定义属性</button>
</div>`,
        css: `.demo-box { padding: 20px; }
.demo-box button { 
  background: #ff6b6b; color: white; border: none; 
  padding: 8px 16px; border-radius: 4px; cursor: pointer;
  margin-top: 10px;
}
.demo-box button:hover { background: #ff5252; }`,
        description: '移除之前通过 prop 设置的自定义属性',
        showDemo: true,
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
        code: `$('#demo-box1').addClass('highlight');
$('#add-msg').text('已添加 highlight 类').css('color', 'green');`,
        html: `<div class="demo-box">
  <div id="demo-box1" class="box">点击按钮添加样式</div>
  <p id="add-msg" style="margin-top: 10px; color: #666;"></p>
  <button id="add-class-btn">添加 highlight 类</button>
</div>`,
        css: `.demo-box { padding: 20px; }
.demo-box .box { 
  padding: 20px; background: #f5f5f5; border: 2px solid #ddd; 
  border-radius: 8px; transition: all 0.3s;
}
.demo-box .box.highlight { 
  background: #fff3cd; border-color: #ffc107; 
  box-shadow: 0 2px 8px rgba(255, 193, 7, 0.3);
}
.demo-box button { 
  background: #00a896; color: white; border: none; 
  padding: 8px 16px; border-radius: 4px; cursor: pointer;
  margin-top: 10px;
}
.demo-box button:hover { background: #008c7d; }`,
        description: '为元素添加 highlight 类',
        showDemo: true,
      },
      {
        title: '使用函数添加类名',
        code: `$('#item-list li').addClass(function(index) {
  return 'item-' + index;
});
$('#item-list li').each(function(i) {
  $(this).text('Item ' + i + ' (类: item-' + i + ')');
});`,
        html: `<div class="demo-box">
  <ul id="item-list" style="list-style: none; padding: 0;">
    <li class="list-item">Item 0</li>
    <li class="list-item">Item 1</li>
    <li class="list-item">Item 2</li>
  </ul>
  <button id="add-class-fn-btn">为每个 item 添加不同类</button>
</div>`,
        css: `.demo-box { padding: 20px; }
.demo-box .list-item { 
  padding: 8px 12px; margin: 4px 0; 
  background: #f5f5f5; border-radius: 4px;
  transition: all 0.3s;
}
.demo-box .list-item.item-0 { background: #ffebee; border-left: 4px solid #f44336; }
.demo-box .list-item.item-1 { background: #e3f2fd; border-left: 4px solid #2196f3; }
.demo-box .list-item.item-2 { background: #e8f5e9; border-left: 4px solid #4caf50; }
.demo-box button { 
  background: #00a896; color: white; border: none; 
  padding: 8px 16px; border-radius: 4px; cursor: pointer;
  margin-top: 10px;
}
.demo-box button:hover { background: #008c7d; }`,
        description: '为每个 li 元素添加不同的类名',
        showDemo: true,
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
        code: `$('#demo-box2').removeClass('active');
$('#remove-msg').text('已移除 active 类').css('color', 'red');`,
        html: `<div class="demo-box">
  <div id="demo-box2" class="box active">这是一个有 active 类的元素</div>
  <p id="remove-msg" style="margin-top: 10px; color: #666;"></p>
  <button id="remove-class-btn">移除 active 类</button>
</div>`,
        css: `.demo-box { padding: 20px; }
.demo-box .box { 
  padding: 20px; background: #f5f5f5; border: 2px solid #ddd; 
  border-radius: 8px; transition: all 0.3s;
}
.demo-box .box.active { 
  background: #00a896; color: white; border-color: #008c7d;
  box-shadow: 0 2px 8px rgba(0, 168, 150, 0.3);
}
.demo-box button { 
  background: #ff6b6b; color: white; border: none; 
  padding: 8px 16px; border-radius: 4px; cursor: pointer;
  margin-top: 10px;
}
.demo-box button:hover { background: #ff5252; }`,
        description: '移除元素的 active 类',
        showDemo: true,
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
        code: `$('#demo-box3').toggleClass('highlight');
var hasClass = $('#demo-box3').hasClass('highlight');
$('#toggle-msg').text(hasClass ? '已添加 highlight 类' : '已移除 highlight 类')
  .css('color', hasClass ? 'green' : 'red');`,
        html: `<div class="demo-box">
  <div id="demo-box3" class="box">点击按钮切换样式</div>
  <p id="toggle-msg" style="margin-top: 10px; color: #666;"></p>
  <button id="toggle-class-btn">切换 highlight 类</button>
</div>`,
        css: `.demo-box { padding: 20px; }
.demo-box .box { 
  padding: 20px; background: #f5f5f5; border: 2px solid #ddd; 
  border-radius: 8px; transition: all 0.3s;
}
.demo-box .box.highlight { 
  background: #fff3cd; border-color: #ffc107; 
  box-shadow: 0 2px 8px rgba(255, 193, 7, 0.3);
}
.demo-box button { 
  background: #00a896; color: white; border: none; 
  padding: 8px 16px; border-radius: 4px; cursor: pointer;
  margin-top: 10px;
}
.demo-box button:hover { background: #008c7d; }`,
        description: '切换元素的 highlight 类',
        showDemo: true,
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
        code: `var content = $('#html-demo').html();
$('#html-result').text('HTML内容: ' + content.replace(/</g, '&lt;'));`,
        html: `<div class="demo-box">
  <div id="html-demo"><span style="color: red;">红色文本</span> <b>加粗</b></div>
  <p id="html-result" style="margin-top: 10px; color: #666;">点击获取 HTML</p>
  <button id="get-html-btn">获取 HTML</button>
</div>`,
        css: `.demo-box { padding: 20px; }
.demo-box button { 
  background: #00a896; color: white; border: none; 
  padding: 8px 16px; border-radius: 4px; cursor: pointer;
  margin-top: 10px;
}
.demo-box button:hover { background: #008c7d; }`,
        description: '获取 div 的 HTML 内容',
        showDemo: true,
      },
      {
        title: '设置 HTML 内容',
        code: `$('#html-demo2').html('<span style="color: green;">✓ 更新成功</span> <b>新内容</b>');
$('#html-set-msg').text('已设置 HTML').css('color', 'green');`,
        html: `<div class="demo-box">
  <div id="html-demo2">原始内容</div>
  <p id="html-set-msg" style="margin-top: 10px; color: #666;"></p>
  <button id="set-html-btn">设置 HTML</button>
</div>`,
        css: `.demo-box { padding: 20px; }
.demo-box button { 
  background: #00a896; color: white; border: none; 
  padding: 8px 16px; border-radius: 4px; cursor: pointer;
  margin-top: 10px;
}
.demo-box button:hover { background: #008c7d; }`,
        description: '设置 div 的 HTML 内容',
        showDemo: true,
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
        code: `var text = $('#text-demo').text();
$('#text-result').text('文本内容: ' + text);`,
        html: `<div class="demo-box">
  <p id="text-demo"><b>这是</b>一段包含&lt;标签&gt;的文本</p>
  <p id="text-result" style="margin-top: 10px; color: #666;">点击获取纯文本</p>
  <button id="get-text-btn">获取 text()</button>
</div>`,
        css: `.demo-box { padding: 20px; }
.demo-box button { 
  background: #00a896; color: white; border: none; 
  padding: 8px 16px; border-radius: 4px; cursor: pointer;
  margin-top: 10px;
}
.demo-box button:hover { background: #008c7d; }`,
        description: '获取元素的纯文本内容（不含 HTML 标签）',
        showDemo: true,
      },
      {
        title: '设置文本',
        code: `$('#text-demo2').text('新文本内容（<b>标签</b>会被转义）');
$('#text-set-msg').text('已设置文本（HTML标签被转义）').css('color', 'green');`,
        html: `<div class="demo-box">
  <p id="text-demo2">原始文本</p>
  <p id="text-set-msg" style="margin-top: 10px; color: #666;"></p>
  <button id="set-text-btn">设置 text()</button>
</div>`,
        css: `.demo-box { padding: 20px; }
.demo-box button { 
  background: #00a896; color: white; border: none; 
  padding: 8px 16px; border-radius: 4px; cursor: pointer;
  margin-top: 10px;
}
.demo-box button:hover { background: #008c7d; }`,
        description: '设置元素的纯文本内容',
        showDemo: true,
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
        code: `var inputValue = $('#val-input').val();
$('#val-result').text('输入值: ' + inputValue);`,
        html: `<div class="demo-box">
  <input id="val-input" type="text" value="Hello jQuery" style="padding: 8px; width: 200px;">
  <p id="val-result" style="margin-top: 10px; color: #666;">点击获取输入值</p>
  <button id="get-val-btn">获取 val()</button>
</div>`,
        css: `.demo-box { padding: 20px; }
.demo-box input { border: 2px solid #ddd; border-radius: 4px; }
.demo-box button { 
  background: #00a896; color: white; border: none; 
  padding: 8px 16px; border-radius: 4px; cursor: pointer;
  margin-top: 10px;
}
.demo-box button:hover { background: #008c7d; }`,
        description: '获取输入框的值',
        showDemo: true,
      },
      {
        title: '设置输入值',
        code: `$('#val-input2').val('新值已设置！');
$('#val-set-msg').text('已设置新值').css('color', 'green');`,
        html: `<div class="demo-box">
  <input id="val-input2" type="text" value="原始值" style="padding: 8px; width: 200px;">
  <p id="val-set-msg" style="margin-top: 10px; color: #666;"></p>
  <button id="set-val-btn">设置 val()</button>
</div>`,
        css: `.demo-box { padding: 20px; }
.demo-box input { border: 2px solid #ddd; border-radius: 4px; }
.demo-box button { 
  background: #00a896; color: white; border: none; 
  padding: 8px 16px; border-radius: 4px; cursor: pointer;
  margin-top: 10px;
}
.demo-box button:hover { background: #008c7d; }`,
        description: '设置输入框的值',
        showDemo: true,
      },
      {
        title: '设置下拉框选中值',
        code: `$('#val-select').val('banana');
$('#select-msg').text('已选择: 香蕉').css('color', 'green');`,
        html: `<div class="demo-box">
  <select id="val-select" style="padding: 8px; width: 150px;">
    <option value="">请选择</option>
    <option value="apple">苹果</option>
    <option value="banana">香蕉</option>
    <option value="orange">橙子</option>
  </select>
  <p id="select-msg" style="margin-top: 10px; color: #666;"></p>
  <button id="set-select-btn">选择香蕉</button>
</div>`,
        css: `.demo-box { padding: 20px; }
.demo-box select { border: 2px solid #ddd; border-radius: 4px; }
.demo-box button { 
  background: #00a896; color: white; border: none; 
  padding: 8px 16px; border-radius: 4px; cursor: pointer;
  margin-top: 10px;
}
.demo-box button:hover { background: #008c7d; }`,
        description: '设置下拉框的选中值',
        showDemo: true,
      },
    ],
    version: '1.0',
  },
];
