// ==========================================
// 第 85 课精英实战：服务器集群监控看板（CSS Grid + DOM 操控）
// ==========================================

// 一、 HTML 基础结构准备（请直接放入 index.html 的 <body> 中）：
// <div class="dashboard">
//   <header class="dash-header">
//     <h1>服务器集群监控看板</h1>
//   </header>
//   <main id="server-grid">
//     <div id="template-server" class="server-card offline">
//       <h3 class="server-name">备用节点-00</h3>
//       <p class="server-ip">192.168.1.100</p>
//       <span class="server-status">已离线</span>
//     </div>
//     <div id="node-alpha" class="server-card online">
//       <h3 class="server-name">华东核心-01</h3>
//       <p class="server-ip">10.0.1.12</p>
//       <span class="server-status">运行中</span>
//     </div>
//     <div id="node-beta" class="server-card online">
//       <h3 class="server-name">华南核心-02</h3>
//       <p class="server-ip">10.0.2.34</p>
//       <span class="server-status">运行中</span>
//     </div>
//   </main>
// </div>

// 二、 CSS Grid 布局与样式规范（请在 index.html 的 <style> 中独立编写）：
// 1. 页面重置与容器居中：清除默认内外边距并设置怪异盒模型；让 .dashboard 容器最大宽度为 1000px，在页面中水平居中，并留出上下内边距。
// 2. 标题样式：让 .dash-header 居中对齐，并与下方的网格区域保持 24px 的外边距。
// 3. 核心 Grid 网格配置：
//    - 将 #server-grid 设置为 Grid 网格容器；
//    - 划分为 3 列等宽网格（每列占 1 份剩余空间）；
//    - 设置网格行与列之间的间距统一为 20px。
// 4. 卡片基础与状态样式：
//    - 为 .server-card 设置内边距、圆角、边框，并使用 Flex 或 Grid 让内部标题、IP 和状态标签垂直排列且间距美观；
//    - 为 .online 状态类设计在线视觉样式（例如浅绿色背景或绿色边框）；
//    - 为 .offline 状态类设计离线视觉样式（例如浅灰色背景或灰色边框）。

// 三、 JavaScript DOM 节点操控规范（请在 main.js 中独立编写）：
// 1. 克隆并末尾追加（cloneNode + appendChild）：
//    - 获取 ID 为 server-grid 的网格父容器，以及 ID 为 template-server 的模板卡片。
//    - 对 template-server 进行深克隆，存入新常量。
//    - 移除克隆副本身上的 id 属性。
//    - 修改副本内部的 .server-name 为 "北美边缘-03"，.server-ip 为 "172.16.5.88"，.server-status 为 "运行中"。
//    - 切换副本的状态类名：移除 offline 类，添加 online 类。
//    - 将该副本追加到 #server-grid 的最末尾。
const serverGrid = document.querySelector('#server-grid');
const templateServer = document.querySelector('#template-server');

const northAme03 = templateServer.cloneNode(true);
northAme03.removeAttribute('id');

const serverNameEl = northAme03.querySelector('.server-name');
const serverIpEl = northAme03.querySelector('.server-ip');
const serverStatusEl = northAme03.querySelector('.server-status');

serverNameEl.textContent = '北美边缘-03';
serverIpEl.textContent = '172.16.5.88';
serverStatusEl.textContent = '运行中';

// northAme03.classList.toggle('offline');
// northAme03.classList.toggle('online');
northAme03.classList.remove('offline');
northAme03.classList.add('online');
console.log(northAme03);
serverGrid.append(northAme03);
// 2. 凭空创建并插队到最开头（createElement + prepend）：
//    - 使用 createElement 凭空创建一个全新的 <div> 标签（不要克隆）。
//    - 为该标签添加 server-card 和 online 两个样式类。
//    - 填充其内部结构，使其包含与其它卡片完全一致的三个子元素：
//      * 类名为 server-name 的 <h3>，文本为 "主控调度中心"
//      * 类名为 server-ip 的 <p>，文本为 "10.0.0.1"
//      * 类名为 server-status 的 <span>，文本为 "运行中"
//    - 将该新创建的卡片插队放到 #server-grid 的最开头（成为第 1 个格子）。
const mainControlEl = document.createElement('div');
mainControlEl.classList.add('server-card', 'online');

const nameEl = document.createElement('h3');
nameEl.textContent = '主控调度中心';
nameEl.classList.add('server-name');
const ipEl = document.createElement('p');
ipEl.textContent = '10.0.0.1';
ipEl.classList.add('server-ip');
const statusEl = document.createElement('span');
statusEl.textContent = '运行中';
statusEl.classList.add('server-status');
mainControlEl.append(nameEl, ipEl, statusEl);
console.log(mainControlEl);
serverGrid.prepend(mainControlEl);

// 3. 克隆并精准插队到指定节点前（cloneNode + insertBefore）：
//    - 再次对 template-server 进行深克隆，存入新常量，并移除其 id 属性。
//    - 修改副本内部的 .server-name 为 "华北灾备-04"，.server-ip 为 "10.0.3.99"，.server-status 为 "待机中"（保留 offline 样式类即可）。
//    - 获取 ID 为 node-beta（即“华南核心-02”）的卡片节点，将这个灾备副本精准插入到它的正前方。
const northChiBackUp = templateServer.cloneNode(true);
northChiBackUp.removeAttribute('id');

const ncServerNameEl = northChiBackUp.querySelector('.server-name');
const ncServerIpEl = northChiBackUp.querySelector('.server-ip');
const ncServerStatusEl = northChiBackUp.querySelector('.server-status');
ncServerNameEl.textContent = '华北灾备-04';
ncServerIpEl.textContent = '10.0.3.99';
ncServerStatusEl.textContent = '待机中';

const nodeBeta = document.querySelector('#node-beta');
serverGrid.insertBefore(northChiBackUp, nodeBeta);

// 4. 清理初始模板（remove）：
//    - 将原本的 #template-server（“备用节点-00”）从网页中彻底删除。
templateServer.remove();

// 5. 最终页面验收标准：
//    - 网页上应显示 4 张服务器卡片，呈 3 列网格排列（第一行 3 张，第二行自动换行 1 张）。
//    - 从左到右、从上到下的卡片顺序必须严格为：
//      [1] 主控调度中心 -> [2] 华东核心-01 -> [3] 华北灾备-04 -> [4] 华南核心-02 -> [5] 北美边缘-03（共 5 张卡片）。
