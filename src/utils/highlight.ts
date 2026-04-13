/**
 * 代码高亮工具函数
 * 提供简单的 JavaScript/CSS 代码高亮
 */

/**
 * 简单的代码高亮函数
 * 为 JavaScript 代码添加基本的高亮样式
 * @param code 要高亮的代码字符串
 * @returns 带 HTML 标签的高亮代码
 */
export const highlightCode = (code: string): string => {
  if (!code) return '';

  let highlighted = code
    // 转义 HTML 特殊字符
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // 字符串 (单引号和双引号)
  highlighted = highlighted.replace(
    /(['"`])((?:(?!\1)[^\\]|\\.)*)(\1)/g,
    '<span class="code-string">$&</span>'
  );

  // 关键字
  const keywords = [
    'var', 'let', 'const', 'function', 'return', 'if', 'else', 'for', 'while',
    'do', 'switch', 'case', 'break', 'continue', 'default', 'try', 'catch',
    'finally', 'throw', 'new', 'this', 'typeof', 'instanceof', 'void', 'delete',
    'in', 'of', 'true', 'false', 'null', 'undefined', 'class', 'extends',
    'import', 'export', 'async', 'await', 'yield'
  ];
  const keywordRegex = new RegExp(
    `\\b(${keywords.join('|')})\\b`,
    'g'
  );
  highlighted = highlighted.replace(keywordRegex, '<span class="code-keyword">$1</span>');

  // 函数调用
  highlighted = highlighted.replace(
    /(\w+)(?=\s*\()/g,
    '<span class="code-function">$1</span>'
  );

  // 数字
  highlighted = highlighted.replace(
    /\b(\d+\.?\d*)\b/g,
    '<span class="code-number">$1</span>'
  );

  // 注释 (单行)
  highlighted = highlighted.replace(
    /(\/\/.*$)/gm,
    '<span class="code-comment">$1</span>'
  );

  // 注释 (多行)
  highlighted = highlighted.replace(
    /(\/\*[\s\S]*?\*\/)/g,
    '<span class="code-comment">$1</span>'
  );

  return highlighted;
};

/**
 * 简单的 jQuery 代码高亮
 * 专门针对 jQuery 语法进行高亮
 * @param code 代码字符串
 * @returns 高亮后的 HTML 字符串
 */
export const highlightJQuery = (code: string): string => {
  let highlighted = code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // jQuery 方法名
  const jQueryMethods = [
    'addClass', 'removeClass', 'toggleClass', 'hasClass',
    'attr', 'prop', 'data', 'html', 'text', 'val',
    'css', 'add', 'remove', 'append', 'prepend', 'after', 'before',
    'show', 'hide', 'toggle', 'fadeIn', 'fadeOut', 'fadeToggle', 'slideUp', 'slideDown',
    'on', 'off', 'bind', 'unbind', 'click', 'hover', 'trigger',
    'ajax', 'get', 'post', 'getJSON', 'getScript', 'load',
    'each', 'map', 'filter', 'find', 'parent', 'children', 'siblings',
    'closest', 'next', 'prev', 'first', 'last', 'eq'
  ];

  // $ 符号
  highlighted = highlighted.replace(
    /\$/g,
    '<span class="code-jquery">$</span>'
  );

  // jQuery 方法
  const methodRegex = new RegExp(
    `\\.(${jQueryMethods.join('|')})\\b`,
    'g'
  );
  highlighted = highlighted.replace(methodRegex, '.<span class="code-function">$1</span>');

  // 字符串
  highlighted = highlighted.replace(
    /(['"])((?:(?!\1)[^\\]|\\.)*)(\1)/g,
    '<span class="code-string">$&</span>'
  );

  // 注释
  highlighted = highlighted.replace(
    /(\/\/.*$)/gm,
    '<span class="code-comment">$1</span>'
  );

  return highlighted;
};
