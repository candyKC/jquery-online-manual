/**
 * API 数据文件 - 事件对象、延迟对象、回调函数模块
 */
import type { ApiItem } from '@/types';

export const eventObjectApiItems: ApiItem[] = [
  { id: 'eve-currenttarget', name: 'eve.currentTarget', title: 'event.currentTarget', categoryId: 'event-object', description: '在事件冒泡阶段中的当前 DOM 元素。', returnValue: 'Element', version: '1.0' },
  { id: 'eve-data', name: 'eve.data', title: 'event.data', categoryId: 'event-object', description: '当前执行的 handler 被绑定时传入的额外参数。', returnValue: 'Object', version: '1.1' },
  { id: 'eve-delegatetarget', name: 'eve.delegateTarget', title: 'event.delegateTarget', categoryId: 'event-object', description: '当前调用的 jQuery 事件所附加的 DOM 元素。', returnValue: 'Element', version: '1.7+' },
  { id: 'eve-isdefaultprevented', name: 'eve.isDefaultPrevented()', title: 'event.isDefaultPrevented()', categoryId: 'event-object', description: '根据事件对象中是否调用过 event.preventDefault() 返回一个布尔值。', returnValue: 'Boolean', version: '1.3' },
  { id: 'eve-preventdefault', name: 'eve.preventDefault()', title: 'event.preventDefault()', categoryId: 'event-object', description: '阻止事件的默认行为。', returnValue: 'undefined', version: '1.0' },
  { id: 'eve-stoppropagation', name: 'eve.stopPropagation()', title: 'event.stopPropagation()', categoryId: 'event-object', description: '阻止事件向上冒泡。', returnValue: 'undefined', version: '1.0' },
  { id: 'eve-target', name: 'eve.target', title: 'event.target', categoryId: 'event-object', description: '触发事件的 DOM 元素。', returnValue: 'Element', version: '1.0' },
  { id: 'eve-type', name: 'eve.type', title: 'event.type', categoryId: 'event-object', description: '描述事件的性质。', returnValue: 'String', version: '1.0' },
  { id: 'eve-which', name: 'eve.which', title: 'event.which', categoryId: 'event-object', description: '针对键盘和鼠标事件，该属性指示按下的是哪个特定的按钮或键。', returnValue: 'Number', version: '1.1.3' },
];

export const deferredApiItems: ApiItem[] = [
  { id: 'def-done', name: 'def.done(d,[d])', title: 'def.done(doneCallbacks)', categoryId: 'deferred', description: '当 Deferred（延迟）对象解决时，调用添加的处理函数。', returnValue: 'Deferred', version: '1.5' },
  { id: 'def-fail', name: 'def.fail(failCallbacks)', title: 'def.fail(failCallbacks)', categoryId: 'deferred', description: '当 Deferred 对象被拒绝时，调用添加的处理函数。', returnValue: 'Deferred', version: '1.5' },
  { id: 'def-then', name: 'def.then(d[,f][,p])', title: 'def.then(doneFilter[,failFilter][,progressFilter])', categoryId: 'deferred', description: '添加处理程序，当 Deferred 对象被解决、拒绝或仍在进行中时调用。', returnValue: 'Promise', version: '1.8' },
  { id: 'def-promise', name: 'def.promise([ty],[ta])', title: 'def.promise([type],[target])', categoryId: 'deferred', description: '返回 Deferred 对象的 Promise（承诺）对象。', returnValue: 'Promise', version: '1.6+' },
  { id: 'def-always', name: 'def.always(al,[al])', title: 'def.always(alwaysCallbacks)', categoryId: 'deferred', description: '当 Deferred 对象被解决或被拒绝时，都调用添加的处理函数。', returnValue: 'Deferred', version: '1.6+' },
  { id: 'def-state', name: 'def.state()', title: 'def.state()', categoryId: 'deferred', description: '确定一个 Deferred（延迟）对象的当前状态。', returnValue: 'String', version: '1.7+' },
];

export const callbacksApiItems: ApiItem[] = [
  { id: 'cal-add', name: 'cal.add(callbacks)', title: 'callbacks.add(callbacks)', categoryId: 'callbacks', description: '向回调列表中添加一个回调或回调集合。', returnValue: 'undefined', version: '1.7+' },
  { id: 'cal-fire', name: 'cal.fire(arguments)', title: 'callbacks.fire(arguments)', categoryId: 'callbacks', description: '用给定的参数调用列表中的回调函数。', returnValue: 'undefined', version: '1.7+' },
  { id: 'cal-firewith', name: 'cal.fireWith([c][,a])', title: 'callbacks.fireWith([context][,args])', categoryId: 'callbacks', description: '用给定的上下文和参数调用列表中的回调函数。', returnValue: 'undefined', version: '1.7+' },
  { id: 'cal-has', name: 'cal.has(callback)', title: 'callbacks.has(callback)', categoryId: 'callbacks', description: '检查列表中是否有特定的回调。', returnValue: 'Boolean', version: '1.7+' },
  { id: 'cal-remove', name: 'cal.remove(callbacks)', title: 'callbacks.remove(callbacks)', categoryId: 'callbacks', description: '从回调列表中移除一个回调或回调集合。', returnValue: 'undefined', version: '1.7+' },
  { id: 'jquery-callbacks', name: '$.callbacks(flags)', title: '$.callbacks(flags)', categoryId: 'callbacks', description: '一个多用途的回调列表对象。', returnValue: 'Callbacks', version: '1.7+' },
];
