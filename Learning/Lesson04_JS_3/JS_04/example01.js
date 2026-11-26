// 1. 点击事件（click）：实现点击计数
const countBtn = document.querySelector("#count-btn");
let clickTimes = 0;

countBtn.addEventListener("click", () => {
  clickTimes++;
  countBtn.textContent = `点我计数：${clickTimes}`;
});

// 2. 配置项变体（{ once: true }）：限制按钮只能生效一次
const giftBtn = document.querySelector("#gift-btn");

giftBtn.addEventListener("click", () => {
  giftBtn.textContent = "礼包已领取！";
  giftBtn.setAttribute("disabled", "true");
}, { once: true });

// 3. 鼠标移入与移出事件（mouseenter / mouseleave）
const sensorBox = document.querySelector("#sensor-box");

sensorBox.addEventListener("mouseenter", () => {
  sensorBox.classList.add("hovered");
  sensorBox.textContent = "检测到鼠标进入！";
});

sensorBox.addEventListener("mouseleave", () => {
  sensorBox.classList.remove("hovered");
  sensorBox.textContent = "把鼠标移进来试试";
});