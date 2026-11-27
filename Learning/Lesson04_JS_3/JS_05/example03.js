const menuList = document.querySelector("#menu-list");
const addDishBtn = document.querySelector("#add-dish-btn");

// 1. 核心：只在父容器 #menu-list 上绑定 1 个点击监听器（事件委托）
menuList.addEventListener("click", (e) => {
  // 安检过滤：只有当真正点击的元素包含 "dish-item" 类名时才响应
  // （如果点到了 ul 的灰色空白背景，contains 返回 false，直接忽略）
  if (e.target.classList.contains("dish-item")) {
    e.target.classList.toggle("picked");
    console.log("你选中/取消了菜品：", e.target.textContent);
  }
});

// 2. 验证动态新增元素：即使现在才新创建的 li，点击它依然能变色！
addDishBtn.addEventListener("click", () => {
  const newDish = document.createElement("li");
  newDish.textContent = "麻婆豆腐（新上架）";
  newDish.classList.add("dish-item");
  menuList.appendChild(newDish);
});