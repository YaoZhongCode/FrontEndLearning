// ==========================================
// 第 85 课 - 2 练习题：删除 DOM 节点（remove）
// ==========================================

// 准备工作：请在 index.html 的 <body> 中放入以下结构：
// <div id="notification-area">
//   <div id="top-alert">重要提示：系统将在 5 分钟后维护</div>
//   <ul id="task-container">
//     <li class="task">修复登录页面样式</li>
//     <li class="task completed">配置服务器环境</li>
//     <li class="task">编写接口文档</li>
//     <li class="task completed">初始化数据库</li>
//   </ul>
// </div>

// 练习题 1：精准删除单个指定节点
// 1. 获取 ID 为 top-alert 的提示框节点。
// 2. 使用现代标准方法（remove）将该节点从网页中彻底删除。
const topAlertEl = document.querySelector('#top-alert');
topAlertEl.remove();

// 练习题 2：批量筛选并删除多个指定节点
// 1. 使用 querySelectorAll 获取所有同时包含 task 和 completed 类名的 <li> 节点集合。
// 2. 使用 forEach 遍历获取到的节点集合，在循环中将每一个已完成的任务节点从网页中彻底删除。
// 3. 运行网页并打开浏览器开发者工具（F12 -> 元素/Elements 面板），确认列表中只剩下 2 个未完成任务，且被删除的标签在 HTML 结构中已彻底消失。
const completedTasks = document.querySelectorAll(".task.completed");
console.log(completedTasks);
completedTasks.forEach(item => item.remove());