// ==========================================
// 第 85 课 - 3 练习题：节点插队插入（prepend 与 insertBefore）
// ==========================================

// 准备工作：请在 index.html 的 <body> 中放入以下结构：
// <div id="news-board">
//   <h3>实时快讯</h3>
//   <ul id="news-list">
//     <li class="news-item">旧闻 1：常规系统巡检完成</li>
//     <li class="news-item" id="target-news">旧闻 2：数据库备份结束</li>
//   </ul>
// </div>

// 练习题 1：使用 prepend 将最新快讯顶到最前面
// 1. 获取 ID 为 news-list 的 <ul> 父容器节点。
// 2. 使用 createElement 创建一个新的 <li> 节点，设置纯文本为 "【突发】核心服务器已上线"，并添加类名 news-item。
// 3. 使用 prepend 方法将该新 <li> 节点插入到 news-list 的最开头。
const newsList = document.querySelector('#news-list');
const newLi = document.createElement('li');
newLi.textContent = '【突发】核心服务器已上线';
newLi.classList.add('news-item' , 'emergency');
// newLi.classList.add('emergency'); //自己添加的，不做扣分点
newsList.prepend(newLi);

// 练习题 2：使用 insertBefore 将通知精准插到指定条目之前
// 1. 获取 ID 为 target-news 的参考节点（即“旧闻 2”）。
// 2. 使用 createElement 创建一个新的 <li> 节点，设置纯文本为 "【插播】网络延迟已恢复正常"，并添加类名 news-item。
// 3. 使用 insertBefore 方法将该新 <li> 节点精准插入到 target-news 节点的正前方。
// 4. 运行网页，确认列表从上到下依次为：【突发】、旧闻 1、【插播】、旧闻 2。
const targetNews = document.querySelector('#target-news');
const newLi2 = document.createElement('li');
newLi2.textContent = '【插播】网络延迟已恢复正常';
newLi2.classList.add('news-item');
newsList.insertBefore(newLi2, targetNews);