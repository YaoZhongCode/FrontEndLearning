// ==========================================
// 第 87 课 - 2 练习题：事件冒泡与阻止冒泡（e.stopPropagation）
// ==========================================

// 准备工作：请在 index.html 的 <body> 中放入以下结构（可自行在 <style> 中给 .product-box 写边框与内边距样式）：
// <div id="product-box" class="product-box">
//   <h4>无线降噪耳机</h4>
//   <p>价格：¥599</p>
//   <button id="buy-btn">直接购买</button>
//   <button id="detail-btn">查看参数（测试冒泡）</button>
// </div>
// <p id="action-log">状态：等待点击</p>

// 练习题 1：体验默认的事件冒泡机制
// 1. 获取 ID 为 product-box 的父容器节点、ID 为 detail-btn 的按钮节点，以及 ID 为 action-log 的日志段落节点。
// 2. 给父容器 product-box 绑定 click 事件监听器：当被触发时，将 action-log 的纯文本修改为 "触发了【商品卡片】点击：打开商品详情页"。
// 3. 给子按钮 detail-btn 绑定 click 事件监听器（注意：此处不要写阻止冒泡）：
//    - 在控制台使用 console.log 打印 "子按钮 detail-btn 被点击了"；
//    - 运行网页并点击“查看参数”按钮，观察页面上的 action-log 是否也跟着变成了父容器设置的文字（验证事件冒泡现象）。
const productBox = document.querySelector('#product-box');
const detailBtn = document.querySelector('#detail-btn');
const actionLog = document.querySelector('#action-log');
productBox.addEventListener('click', () => {
    actionLog.textContent = '触发了【商品卡片】点击：打开商品详情页';
});
detailBtn.addEventListener('click', () => console.log("子按钮 detail-btn 被点击了"));

//结论：点击查看参数，由于没有阻断传播，会向上触发父卡片的click事件

// 练习题 2：使用 e.stopPropagation() 阻断事件向上传染
// 1. 获取 ID 为 buy-btn 的购买按钮节点。
// 2. 给 buy-btn 绑定 click 事件监听器，接收事件对象参数 e。
// 3. 在回调函数中：
//    - 调用 e.stopPropagation() 阻止事件向父容器 product-box 冒泡；
//    - 将 action-log 的纯文本修改为 "触发了【直接购买】按钮：已加入结算清单（未触发卡片点击）"。
// 4. 运行网页并点击“直接购买”按钮，确认 action-log 显示购买提示，且没有被父容器的文字覆盖。
const buyBtn = document.querySelector('#buy-btn');
buyBtn.addEventListener('click', (e) => {
    e.stopPropagation();

    actionLog.textContent = '触发了【直接购买】按钮：已加入结算清单（未触发卡片点击）';
});

//结论：阻断了传播，不会触发父卡片productBox的click事件