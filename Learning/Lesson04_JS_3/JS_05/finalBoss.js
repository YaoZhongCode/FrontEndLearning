// ==========================================
// 🏆 第 87 课最终 Boss 实战：动态工单与通知管理中心
// ==========================================

// 一、 HTML 基础结构（直接放入 index.html 的 <body> 中）：
// <div id="workspace">
//   <h2>运维工单调度中心</h2>
//
//   <form id="ticket-form">
//     <input type="text" id="ticket-input" placeholder="输入新工单内容...">
//     <button type="submit">派发工单</button>
//   </form>
//
//   <p id="status-bar">系统状态：运行正常，等待指令</p>
//
//   <div id="ticket-list">
//     <div class="ticket-card">
//       <span class="ticket-title">修复数据库连接池超时</span>
//       <a href="https://developer.mozilla.org" class="manual-link">排查手册</a>
//       <button class="resolve-btn">标记已解决</button>
//       <button class="delete-btn">删除</button>
//     </div>
//     <div class="ticket-card">
//       <span class="ticket-title">升级 Nginx 反向代理配置</span>
//       <a href="https://developer.mozilla.org" class="manual-link">排查手册</a>
//       <button class="resolve-btn">标记已解决</button>
//       <button class="delete-btn">删除</button>
//     </div>
//   </div>
// </div>

// 二、 CSS 样式要求（在 index.html 的 <style> 中自由发挥设计，需包含以下状态类）：
// 1. 基础布局：合理使用 Flex 或 Grid 排版，让 #workspace 居中美观，#ticket-card 内部元素横向排列整齐。
// 2. 必须提前写好两个状态样式类：
//    - .selected：卡片被选中高亮时的样式（例如改变边框颜色或背景色）；
//    - .resolved：工单标记“已解决”时的样式（例如文字加删除线 line-through、颜色变灰）。

// 三、 JavaScript 核心逻辑规范（全部写在 main.js 中）：

// 关卡 1：外层工作区冒泡陷阱（测试 stopPropagation 是否生效）
// 1. 获取 ID 为 workspace 的最外层容器节点，以及 ID 为 status-bar 的状态栏节点。
// 2. 给 #workspace 绑定 click 点击事件监听器：
//    - 当事件冒泡到这里时，将 #status-bar 的纯文本修改为 "【外层监控】你点击了工作区空白背景"。
const workSpace = document.querySelector('#workspace');
const statusBar = document.querySelector('#status-bar');
workSpace.addEventListener('click', () => {
    statusBar.textContent = '【外层监控】你点击了工作区空白背景';
});

// 关卡 2：事件委托总控台（仅在 #ticket-list 上绑定 1 个 click 监听器！）
// 1. 获取 ID 为 ticket-list 的工单列表父容器。
// 2. 给 #ticket-list 绑定 1 个 click 事件监听器，接收事件对象 e，根据 e.target 精准分流处理以下 4 种点击情况：
const ticketList = document.querySelector('#ticket-list');
ticketList.addEventListener('click', (e) => {
    //分支A
    if(e.target.classList.contains('manual-link')){
        e.preventDefault();
        e.stopPropagation();
        statusBar.textContent = '【拦截跳转】已阻止打开外部链接，正在本地加载排查手册';
    }
    //分支B
    if(e.target.classList.contains('resolve-btn')){
        e.stopPropagation();
        const parentEl = e.target.parentElement;
        parentEl.classList.toggle('resolved');
        console.log(parentEl);
        statusBar.textContent = '【状态变更】已切换工单解决状态';
    }
    //分支C
    if(e.target.classList.contains('delete-btn')){
        e.stopPropagation();
        const parentEl = e.target.parentElement;
        parentEl.remove();
        statusBar.textContent = '【工单移除】已彻底删除一条工单';
    }

    //分支D
    if(e.target.classList.contains('ticket-card')){
        e.stopPropagation();
        e.target.classList.toggle('selected');
        statusBar.textContent = '【卡片选中】已切换当前工单高亮状态';
    }
});
//
//    【分支 A：点击了“排查手册”超链接（e.target 包含 manual-link 类）】
//    - 调用 e.preventDefault() 阻止浏览器跳转到外部网页；
//    - 调用 e.stopPropagation() 阻止点击事件向上冒泡触发外层 #workspace；
//    - 将 #status-bar 的纯文本修改为 "【拦截跳转】已阻止打开外部链接，正在本地加载排查手册"。
//
//    【分支 B：点击了“标记已解决”按钮（e.target 包含 resolve-btn 类）】
//    - 调用 e.stopPropagation() 阻止事件向上冒泡；
//    - 通过 e.target.parentElement 找到所属的工单卡片，切换（toggle）它的 resolved 样式类；
//    - 将 #status-bar 的纯文本修改为 "【状态变更】已切换工单解决状态"。
//
//    【分支 C：点击了“删除”按钮（e.target 包含 delete-btn 类）】
//    - 调用 e.stopPropagation() 阻止事件向上冒泡；
//    - 通过 e.target.parentElement 找到所属的工单卡片，将其从网页中彻底删除（remove）；
//    - 将 #status-bar 的纯文本修改为 "【工单移除】已彻底删除一条工单"。
//
//    【分支 D：点击了工单卡片空白区域本身（e.target 包含 ticket-card 类）】
//    - 调用 e.stopPropagation() 阻止事件向上冒泡；
//    - 切换（toggle）当前被点卡片（e.target）的 selected 高亮样式类；
//    - 将 #status-bar 的纯文本修改为 "【卡片选中】已切换当前工单高亮状态"。

// 关卡 3：表单提交拦截与动态插队派发（preventDefault + createElement + prepend）
// 1. 获取 ID 为 ticket-form 的表单节点和 ID 为 ticket-input 的输入框节点。
// 2. 给 #ticket-form 绑定 submit 提交事件监听器，接收事件对象 e：
//    - 调用 e.preventDefault() 阻止提交表单时网页刷新；
//    - 读取输入框的值（可顺手用 .trim() 去除首尾空格），判断如果严格等于空字符串 ""：
//      * 将 #status-bar 的纯文本修改为 "【派发失败】工单内容不能为空！"，并直接 return 结束函数；
//    - 若输入有效：
//      * 使用 createElement 创建一个新的 <div class="ticket-card"> 卡片节点；
//      * 内部填充与初始卡片完全一致的 4 个子标签（<span class="ticket-title">、<a href="https://developer.mozilla.org" class="manual-link">排查手册</a>、<button class="resolve-btn">标记已解决</button>、<button class="delete-btn">删除</button>），其中 span 的纯文本设为刚输入的内容；
//      * 使用 prepend 将新工单卡片插队放到 #ticket-list 的最顶部（第一条）；
//      * 清空输入框（value 设为 ""），并将 #status-bar 的纯文本更新为 "【派发成功】新工单已置顶上线"。
const ticketForm = document.querySelector('#ticket-form');
const ticketInput = document.querySelector('#ticket-input');
ticketForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const userInput = ticketInput.value.trim();
    //console.log(userInput);
    if(userInput === ''){
        statusBar.textContent = '【派发失败】工单内容不能为空！';
        return;
    }
    const tempEl = document.createElement('div');
    tempEl.classList.add('ticket-card');
    const spanEl = document.createElement('span');
    spanEl.classList.add('ticket-title');
    spanEl.textContent = userInput;
    const aEl = document.createElement('a');
    aEl.classList.add('manual-link');
    aEl.href = 'https://developer.mozilla.org'
    //console.log(aEl);
    const buttonEl1 = document.createElement('button');
    buttonEl1.textContent = '标记已解决';
    buttonEl1.classList.add('resolve-btn');
    const buttonEl2 = document.createElement('button');
    buttonEl2.textContent = '删除';
    buttonEl2.classList.add('delete-btn');

    tempEl.append(spanEl, aEl, buttonEl1, buttonEl2);
    console.log(tempEl);
    ticketList.prepend(tempEl);
    ticketInput.value = "";
    statusBar.textContent = '【派发成功】新工单已置顶上线';
});

// 四、 最终通关自测清单：
// 1. 页面刚打开时，输入新工单并按回车或点“派发工单”，页面不刷新，新卡片出现在列表第一条。
// 2. 点击新卡片上的“排查手册”，不跳转网页，状态栏提示拦截跳转，且不触发外层工作区文字。
// 3. 点击新卡片上的“标记已解决”，卡片文字变灰加删除线；点击“删除”，整张卡片消失。
// 4. 点击卡片空白处，卡片边框/背景高亮；点击卡片外面的大背景，状态栏显示“【外层监控】你点击了工作区空白背景”。