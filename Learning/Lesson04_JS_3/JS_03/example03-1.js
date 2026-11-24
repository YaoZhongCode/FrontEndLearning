// 1. 先抓取网页上已经存在的父容器（我们要往这个 ul 里面塞新东西）
const listContainer = document.querySelector("#shopping-list");

// 2. 第一步：在内存里凭空捏出一个新的 <li> 标签（此时网页上还看不到它）
const newLi = document.createElement("li");

// 3. 装修这个新标签：给它填上文字，贴上提前写好的 CSS 样式类
newLi.textContent = "全麦面包";
newLi.classList.add("item", "highlight");

// 4. 第二步：把装修好的 newLi 正式塞进 listContainer 的最末尾
// 执行完这行后，网页的“牛奶”下面就会立刻出现蓝色的“全麦面包”
listContainer.appendChild(newLi);