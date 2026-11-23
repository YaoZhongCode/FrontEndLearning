// 1. 获取目标节点
const card = document.querySelector("#user-card");
const nameTitle = document.querySelector(".username");
const bioBox = document.querySelector(".bio");
const submitBtn = document.querySelector("#submit-btn");

// 2. textContent 与 innerHTML 改写内容
nameTitle.textContent = "林冲"; // 修改纯文本
bioBox.innerHTML = "<p><strong>职业：</strong>禁军教头</p>"; // 写入并解析 HTML 标签

// 3. 属性控制（读取自定义属性、移除禁用属性）
const uid = card.getAttribute("data-user-id");
console.log("读取到的用户ID:", uid); // 输出: "9527"

card.setAttribute("data-role", "admin"); // 新增自定义属性
submitBtn.removeAttribute("disabled");   // 移除 disabled 属性，使按钮恢复可点击状态

// 4. classList 样式类管理
card.classList.add("highlight"); // 添加高亮样式类
console.log("是否包含 highlight:", card.classList.contains("highlight")); // true

const isHidden = card.classList.toggle("hidden"); // 第一次切换：添加 hidden 类
console.log("当前是否隐藏:", isHidden); // true

card.classList.toggle("hidden"); // 第二次切换：移除 hidden 类，卡片重新显示