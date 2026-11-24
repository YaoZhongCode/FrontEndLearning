// ==========================================
// 第 85 课 - 1 练习题：动态创建与插入 DOM 节点
// ==========================================

// 准备工作：请在 index.html 的 <body> 中放入以下基础结构（可自行在 <style> 中给 .log-item 写点简单样式）：
// <div id="console-box">
//   <h3>系统运行日志</h3>
//   <ul id="log-list">
//     <li class="log-item">系统初始化完成</li>
//   </ul>
// </div>

// 练习题 1：动态追加单条系统日志
// 1. 获取 ID 为 log-list 的 <ul> 父容器节点。
// 2. 使用 createElement 创建一个新的 <li> 元素节点。
// 3. 为这个新创建的 <li> 设置纯文本内容为 "网络连接已建立"。
// 4. 为这个新创建的 <li> 添加名为 log-item 的样式类。
// 5. 使用 appendChild 将该新 <li> 节点插入到 log-list 容器的最末尾。
const logListEl = document.querySelector('#log-list');
const newLi = document.createElement('li');
newLi.textContent = '网络连接已建立';
newLi.classList.add('log-item');
logListEl.appendChild(newLi);

// 练习题 2：结合数组循环批量生成页面标签
// 1. 声明一个常量 newLogs 赋值为字符串数组：["加载用户配置", "校验安全权限", "启动主界面"]。
// 2. 使用 forEach 遍历 newLogs 数组：
//    - 在每次循环中，创建一个新的 <li> 元素节点；
//    - 将当前遍历到的日志字符串赋值给该 <li> 的纯文本内容；
//    - 为该 <li> 添加名为 log-item 的样式类；
//    - 使用 appendChild 将该 <li> 依次插入到 log-list 容器中。
// 3. 运行网页，确认页面上的列表共有 4 条日志且按顺序排列。
const newLogs = ["加载用户配置", "校验安全权限", "启动主界面"];
newLogs.forEach(item => {
    const tempLi = document.createElement('li');
    tempLi.textContent = item;
    tempLi.classList.add('log-item');
    logListEl.appendChild(tempLi);
});
