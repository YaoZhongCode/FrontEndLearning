// ==========================================
// 第 87 课 - 3 练习题：事件委托（Event Delegation）
// ==========================================

// 准备工作：请在 index.html 的 <body> 中放入以下结构（可自行在 <style> 中给 .todo-item 写基础样式，给 .completed 写划线或变灰样式）：
// <div id="todo-app">
//   <button id="add-task-btn">新增临时任务</button>
//   <ul id="todo-list">
//     <li class="todo-item">阅读需求文档</li>
//     <li class="todo-item">搭建项目框架</li>
//   </ul>
//   <p id="info-bar">提示：点击任意任务可切换完成状态</p>
// </div>

// 练习题 1：使用事件委托管理列表项状态（严禁使用 querySelectorAll 循环绑事件）
// 1. 获取 ID 为 todo-list 的父容器节点，以及 ID 为 info-bar 的提示段落节点。
// 2. 仅给父容器 todo-list 绑定 1 个 click 事件监听器，接收事件对象 e。
// 3. 在回调函数中：
//    - 使用 e.target.classList.contains("todo-item") 判断用户点击的是否为任务项本身（过滤掉对 ul 空白区域的误点）；
//    - 若条件成立：
//      * 使用 toggle 切换 e.target 上的 completed 样式类；
//      * 将 info-bar 的纯文本更新为："已切换任务状态：" 拼接 e.target.textContent。
const todoList = document.querySelector('#todo-list');
const infoBar = document.querySelector('#info-bar');
todoList.addEventListener('click', (e) => {
    //这里我感觉这样写更直观，不符合条件就返回掉，符合再继续，这样具体逻辑不用写在if里，更符合我的直觉
    if(!e.target.classList.contains('todo-item')){
        console.log('不是列表清单，返回掉函数');
        return;
    }
    e.target.classList.toggle('completed');
    infoBar.textContent = `已切换任务状态：${e.target.textContent}`;
})

// 练习题 2：验证事件委托对“未来动态新增节点”的自动生效
// 1. 获取 ID 为 add-task-btn 的按钮节点。
// 2. 给 add-task-btn 绑定 click 点击事件监听器：
//    - 每次点击时，使用 createElement 创建一个新的 <li> 节点；
//    - 设置其纯文本为 "紧急修复线上 Bug"；
//    - 为其添加名为 todo-item 的样式类；
//    - 使用 appendChild 将该新节点追加到 todo-list 容器末尾。
// 3. 运行网页：先点击“新增临时任务”按钮生成新条目，再直接点击新生成的条目，确认它无需重新绑定事件也能正常变色并更新提示文字。
const addTaskBtn = document.querySelector('#add-task-btn');
const taskInput = document.querySelector('#task-input');

addTaskBtn.addEventListener('click', () => {
    //拦截空任务
    if(taskInput.value.trim() === ""){
        infoBar.textContent = '新增任务失败，原因：未输入任务名称';
        return;
    }
    const tempLi = document.createElement('li');
    //此处我使用了输入的文字，这样感觉更灵活，而不是写死一个任务在代码里，而是使用用户传过来的任务
    tempLi.textContent = taskInput.value;
    tempLi.classList.add('todo-item');
    todoList.appendChild(tempLi);
    infoBar.textContent = '新增任务成功！';
    taskInput.value = "";
});