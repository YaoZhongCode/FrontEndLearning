// 1. 获取父容器和要被复制的模板卡片
const productList = document.querySelector("#product-list");
const templateCard = document.querySelector("#template-card");

// 2. 深克隆（传入 true）：把外层 div 连同里面的 title 和 price 一起完整复制
const newCard = templateCard.cloneNode(true);

// 3. 避坑处理：删掉副本身上重复的 id 属性
newCard.removeAttribute("id");

// 4. 修改副本内部的文字内容（注意：是在 newCard 内部查找子节点，不要用 document 查找）
const titleEl = newCard.querySelector(".title");
const priceEl = newCard.querySelector(".price");
titleEl.textContent = "旗舰机械键盘";
priceEl.textContent = "¥399";

// 5. 把改好的副本正式塞进网页列表里
productList.appendChild(newCard);

// 6. 浅克隆对比演示（传入 false）：只复制了外层空壳 div，里面的文字全丢了
const emptyShell = templateCard.cloneNode(false);
emptyShell.removeAttribute("id");
console.log("浅克隆内部文本:", emptyShell.textContent); // 输出为空字符串 ""