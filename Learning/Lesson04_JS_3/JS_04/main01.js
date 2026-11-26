// ==========================================
// 第 86 课 - 1 练习题：事件监听（addEventListener）
// ==========================================

// 准备工作：请在 index.html 的 <body> 中放入以下结构（可自行在 <style> 中给 .lamp 和 .light-on 写明暗背景色样式）：
// <div class="control-panel">
//   <div id="lamp-box" class="lamp">台灯已关闭</div>
//   <button id="switch-btn">开关台灯</button>
//   <div id="hover-zone">安全感应区</div>
// </div>

// 练习题 1：点击按钮切换开关状态（click + classList.toggle）
// 1. 获取 ID 为 lamp-box 的台灯容器节点，以及 ID 为 switch-btn 的按钮节点。
// 2. 给 switch-btn 绑定 click 点击事件监听器：
//    - 每次点击时，使用 toggle 方法切换 lamp-box 上的 light-on 样式类；
//    - 根据 lamp-box 当前是否包含 light-on 类（使用 contains 检测），动态修改 lamp-box 的纯文本内容：
//      * 若包含 light-on，文本设为 "台灯已开启"；
//      * 若不包含，文本设为 "台灯已关闭"。
const lampBox = document.querySelector('#lamp-box');
const switchBtn = document.querySelector('#switch-btn');

switchBtn.addEventListener('click', ()=>{
    lampBox.classList.toggle('light-on');
    if(lampBox.classList.contains('light-on')){
        lampBox.textContent = '台灯已开启';
    }else{
        lampBox.textContent = '台灯已关闭';
    }
});

// 练习题 2：鼠标移入移出感应（mouseenter 与 mouseleave）
// 1. 获取 ID 为 hover-zone 的感应区节点。
// 2. 给 hover-zone 绑定 mouseenter 事件：当鼠标移入时，将其纯文本修改为 "警告：检测到入侵！"。
// 3. 给 hover-zone 绑定 mouseleave 事件：当鼠标移出时，将其纯文本恢复为 "安全感应区"。
const hoverZone = document.querySelector('#hover-zone');

hoverZone.addEventListener('mouseenter', ()=>{
    hoverZone.textContent = '警告：检测到入侵！';
});
hoverZone.addEventListener('mouseleave', ()=>{
    hoverZone.textContent = '安全感应区';
});