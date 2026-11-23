// ==========================================
// 第 84 课练习题：DOM 内容改写、属性控制与 classList
// ==========================================

// 准备工作：请在 index.html 的 <body> 中放入以下结构（可自行在 <style> 中为 .active 和 .error 写任意颜色样式以便观察）：
// <div id="panel" class="box" data-status="offline">
//   <h2 class="status-title">系统未连接</h2>
//   <div class="message-area">等待指令...</div>
//   <button id="action-btn" disabled>启动引擎</button>
// </div>

// 练习题 1：文本与 HTML 结构动态渲染
// 1. 获取类名为 status-title 的标题节点，将其纯文本内容修改为 "系统已在线"。
// 2. 获取类名为 message-area 的容器节点，向其内部写入包含 HTML 标签的内容：一个加粗（strong）的 "连接状态：" 文本，后接普通文本 "正常"。
// 3. 使用 console.log 分别打印上述两个节点修改后的 textContent 值。
const statusTitleEl = document.querySelector('.status-title');
statusTitleEl.textContent = '系统已在线';
const messageAreaEl = document.querySelector('.message-area');
messageAreaEl.innerHTML = '<strong>链接状态：</strong>正常';
console.log(statusTitleEl.textContent);
console.log(messageAreaEl.textContent);

// 练习题 2：元素属性读写与状态解除
// 1. 获取 ID 为 panel 的容器节点。
// 2. 读取该节点上的 data-status 属性值并存入常量 initialStatus，使用 console.log 打印该值。
// 3. 将该节点的 data-status 属性值修改更新为 "online"。
// 4. 获取 ID 为 action-btn 的按钮节点，移除其身上的 disabled 禁用属性。
const panelEl = document.querySelector('#panel');
const initialStatus = panelEl.getAttribute('data-status');
console.log(initialStatus);
panelEl.setAttribute('data-status', 'online');
console.log(panelEl.getAttribute('data-status'));
const actionBtnEl = document.querySelector('#action-btn');
actionBtnEl.removeAttribute('disabled');

// 练习题 3：classList 样式类增删与状态切换
// 1. 针对练习题 2 中获取的 panel 容器节点，为其添加名为 active 的样式类。
// 2. 检测 panel 节点当前是否包含 active 类名，将检测结果存入常量 hasActive 并用 console.log 打印。
// 3. 使用 toggle 方法切换 panel 节点的 error 样式类（首次执行应添加该类），并将 toggle 的返回值存入常量 toggleResult 并用 console.log 打印。
// 4. 从 panel 节点上移除名为 box 的默认样式类。
panelEl.classList.add("active");
const hasActive = panelEl.classList.contains('active');
console.log(hasActive);
const toggleResult = panelEl.classList.toggle('error');
console.log(toggleResult);
panelEl.classList.toggle('error');