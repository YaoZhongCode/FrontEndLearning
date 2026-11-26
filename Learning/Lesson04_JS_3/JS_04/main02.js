// ==========================================
// 第 86 课 - 2 练习题：事件对象（event / e）
// ==========================================

// 准备工作：请在 index.html 的 <body> 中放入以下结构（可自行在 <style> 中给 .selected 写一个高亮背景色样式）：
// <div id="panel">
//   <button class="option-btn">选项 A</button>
//   <button class="option-btn">选项 B</button>
//   <button class="option-btn">选项 C</button>
//   <p id="status-text">当前状态：等待操作</p>
// </div>

// 练习题 1：利用 e.target 批量控制多个按钮
// 1. 使用 querySelectorAll 获取所有类名为 option-btn 的按钮集合。
// 2. 使用 forEach 遍历按钮集合，为每一个按钮绑定 click 点击事件监听器，并在回调函数中接收事件对象参数 e。
// 3. 当任意一个按钮被点击时：
//    - 使用 e.target 切换（toggle）当前被点击按钮的 selected 样式类；
//    - 获取 ID 为 status-text 的段落节点，将其纯文本修改为："你点击了：" 拼接当前被点击按钮的文本内容（通过 e.target 获取）。
const optionBtns = document.querySelectorAll('.option-btn');
const statusTextEl = document.querySelector('#status-text');
optionBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.target.classList.toggle('selected');
        statusTextEl.textContent = `你点击了： ${e.target.textContent}`;
    })
});

// 练习题 2：全局键盘事件监听与特定按键拦截
// 1. 给 document 绑定 keydown 键盘按下事件监听器，接收事件对象参数 e。
// 2. 在回调函数中判断用户按下的按键（e.key）：
//    - 若按下的按键严格等于 "Enter"，将 #status-text 的文本修改为 "指令已确认执行！"；
//    - 若按下的按键严格等于 "Escape"，将 #status-text 的文本重置为 "当前状态：等待操作"；
//    - 其他按键不做任何处理。
document.addEventListener('keydown', (e) => {
    console.log(e.key);
    if(e.key === 'Enter'){
        statusTextEl.textContent = '指令已确认执行！';
    }
    else if(e.key === 'Escape'){
        statusTextEl.textContent = '当前状态：等待操作';
    }
});