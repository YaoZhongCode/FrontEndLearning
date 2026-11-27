// 1. 拦截表单默认的“刷新页面”行为
const loginForm = document.querySelector("#login-form");
const usernameInput = document.querySelector("#username-input");
const tipText = document.querySelector("#tip-text");

// 注意：表单提交事件是绑定在 form 标签上的，事件名叫 "submit"
loginForm.addEventListener("submit", (e) => {
  // 第一步：立刻踩刹车！阻止浏览器刷新整个网页
  e.preventDefault();

  // 第二步：用 JS 自己处理逻辑（读取输入框的 .value）
  const nameValue = usernameInput.value;
  if (nameValue === "") {
    tipText.textContent = "拦截成功：用户名不能为空！";
  } else {
    tipText.textContent = `欢迎回来，${nameValue}！`;
  }
});

// 2. 拦截超链接默认的“跳转网页”行为
const bannedLink = document.querySelector("#banned-link");

bannedLink.addEventListener("click", (e) => {
  e.preventDefault(); // 阻止跳转到百度
  tipText.textContent = "警告：外部链接跳转已被系统拦截！";
});