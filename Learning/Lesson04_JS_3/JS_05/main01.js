// ==========================================
// 第 87 课 - 1 练习题：阻止默认行为（e.preventDefault）
// ==========================================

// 准备工作：请在 index.html 的 <body> 中放入以下结构：
// <div id="app">
//   <form id="comment-form">
//     <input type="text" id="comment-input" placeholder="输入评论内容">
//     <button type="submit">发布评论</button>
//   </form>
//   <p id="feedback">状态：准备就绪</p>
//   <a id="docs-link" href="https://developer.mozilla.org">查看官方技术文档</a>
// </div>

// 练习题 1：拦截表单提交刷新并校验输入内容
// 1. 获取 ID 为 comment-form 的表单节点、ID 为 comment-input 的输入框节点、ID 为 feedback 的提示文本节点。
// 2. 给 comment-form 绑定 submit 提交事件监听器，接收事件对象 e。
// 3. 在回调函数中：
//    - 调用 e.preventDefault() 阻止表单默认的网页刷新行为；
//    - 读取 comment-input 的 value 属性值存入常量 content；
//    - 判断 content 是否严格等于空字符串 ""：
//      * 若为空，将 feedback 的纯文本修改为 "错误：评论内容不能为空！"；
//      * 若不为空，将 feedback 的纯文本修改为 "发布成功：" 拼接 content，并将输入框的 value 清空（赋值为 ""）。
const commentForm = document.querySelector('#comment-form');
const commentInput = document.querySelector('#comment-input');
const feedBack = document.querySelector('#feedback');
commentForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const content = commentInput.value;
    if(content === ""){
        feedBack.textContent = '错误： 评论内容不能为空！';
    }
    else{
        feedBack.textContent = `发布成功： ${content}`;
        commentInput.value = '';
    }
});


// 练习题 2：拦截超链接默认页面跳转
// 1. 获取 ID 为 docs-link 的超链接节点。
// 2. 给 docs-link 绑定 click 点击事件监听器，接收事件对象 e。
// 3. 调用 e.preventDefault() 阻止浏览器跳转到外部网址，并将 feedback 的纯文本修改为 "提示：当前处于离线模式，已阻止外部跳转"。
const docsLink = document.querySelector('#docs-link');
docsLink.addEventListener('click', (e) => {
    e.preventDefault();
    feedBack.textContent = '提示： 当前处于离线模式，已阻止外部跳转';
});
