const postCard = document.querySelector("#post-card");
const likeBtn = document.querySelector("#like-btn");
const logText = document.querySelector("#log-text");
let likes = 0;

// 1. 父元素卡片的点击事件
postCard.addEventListener("click", () => {
  logText.textContent = "操作日志：触发了【父级卡片】事件 -> 正在打开文章详情...";
});

// 2. 子元素按钮的点击事件
likeBtn.addEventListener("click", (e) => {
  // 关键一步：戳破气泡！阻止这次点击向上冒泡传染给 postCard
  // （你可以试着把下面这行注释掉，看看点按钮时会发生什么）
  e.stopPropagation();

  likes++;
  likeBtn.textContent = `点赞 (${likes})`;
  logText.textContent = "操作日志：仅触发了【点赞按钮】，未误触父级卡片！";
});