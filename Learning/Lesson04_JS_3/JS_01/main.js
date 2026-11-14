// ==========================================
// 第 83 课练习题：DOM 树结构与节点选择器
// ==========================================

// 准备工作：请确保 HTML 文件（index.html）中包含以下结构：
// <div id="app">
//   <h2 class="header-title">系统控制台</h2>
//   <ul class="task-list">
//     <li class="task-item pending">任务 A</li>
//     <li class="task-item pending">任务 B</li>
//     <li class="task-item done">任务 C</li>
//   </ul>
// </div>

// 练习题 1：精准获取单节点与空节点空值校验
// 1. 使用 querySelector 获取 ID 为 app 内部类名为 header-title 的 <h2> 节点，存入常量 titleNode。
// 2. 使用 console.log 打印 titleNode 的节点对象。
// 3. 使用 querySelector 尝试获取 class 为 nonexistent 的节点，存入常量 nullNode。
// 4. 使用 console.log 打印 nullNode 的值，并验证其返回值为 null。
const titleNode = document.querySelector("#app .header-title");
console.log(titleNode);

const nullNode = document.querySelector(".nonexistent");
console.log(nullNode);

// 练习题 2：多节点批量获取与 forEach 节点遍历
// 1. 使用 querySelectorAll 获取 class 为 task-list 内部所有 class 包含 pending 的 <li> 节点集合，存入常量 pendingTasks。
// 2. 使用 console.log 打印 pendingTasks 的 length 属性（验证数量是否为 2）。
// 3. 使用 forEach 方法遍历 pendingTasks 集合，在控制台逐个打印每个 <li> 节点对象。
const pendingTasks = document.querySelectorAll(".task-list .task-item.pending");
console.log(pendingTasks.length);

pendingTasks.forEach( item => console.log(item));