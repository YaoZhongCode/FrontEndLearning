// 1. 通过 e.target 直接修改被点击按钮自身的状态
const demoBtn = document.querySelector("#demo-btn");

demoBtn.addEventListener("click", (e) => {
  console.log("触发的事件类型:", e.type);   // 输出: "click"
  console.log("被点击的元素节点:", e.target); // 输出: <button id="demo-btn">...</button>

  // 直接通过 e.target 操作被点击的那个元素
  e.target.textContent = "我已经被点过了";
  e.target.classList.add("done");
});

// 2. 监听全局键盘事件 "keydown"，通过 e.key 获取按键名称
const keyDisplay = document.querySelector("#key-display");

document.addEventListener("keydown", (e) => {
  console.log("按下的按键:", e.key);

  if (e.key === "Enter") {
    keyDisplay.textContent = "你按下了【回车确认键】！";
  } else if (e.key === "Escape") {
    keyDisplay.textContent = "你按下了【Esc 退出键】！";
  } else {
    keyDisplay.textContent = `你按下了普通按键：${e.key}`;
  }
});