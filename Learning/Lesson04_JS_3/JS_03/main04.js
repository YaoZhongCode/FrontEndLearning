// ==========================================
// 第 85 课 - 4 练习题：克隆 DOM 节点（cloneNode）
// ==========================================

// 准备工作：请在 index.html 的 <body> 中放入以下结构（可自行在 <style> 中给 .member-card 写点简单边框样式）：
// <div id="team-box">
//   <div id="first-member" class="member-card">
//     <h4 class="member-name">张三</h4>
//     <p class="member-role">前端工程师</p>
//   </div>
// </div>

// 练习题 1：深克隆卡片模板并修改内部信息
// 1. 获取 ID 为 team-box 的父容器节点，以及 ID 为 first-member 的卡片节点。
// 2. 使用 cloneNode 方法并传入布尔值 true，对 first-member 节点进行深克隆，将新节点存入常量 secondMember。
// 3. 为了避免页面出现重复 ID，移除 secondMember 节点上的 id 属性。
// 4. 在 secondMember 节点内部查找类名为 member-name 的标题节点，将其纯文本修改为 "李四"；查找类名为 member-role 的段落节点，将其纯文本修改为 "后端工程师"。
// 5. 使用 appendChild 将 secondMember 插入到 team-box 容器的末尾。
const teamBox = document.querySelector('#team-box');
const firstMember = document.querySelector('#first-member');
const secondMember = firstMember.cloneNode(true);
secondMember.removeAttribute('id');
const memberNameEl = secondMember.querySelector('.member-name');
const memberRoleEl = secondMember.querySelector('.member-role');
memberNameEl.textContent = '李四';
memberRoleEl.textContent = '后端工程师';
teamBox.appendChild(secondMember);

// 练习题 2：浅克隆对比与手动填充
// 1. 再次对 first-member 节点调用 cloneNode 方法，这次传入布尔值 false 进行浅克隆，将结果存入常量 thirdMember。
// 2. 移除 thirdMember 节点上的 id 属性。
// 3. 使用 console.log 打印 thirdMember 的 textContent，验证浅克隆出来的空壳内部没有任何文字。
// 4. 直接给 thirdMember 设置纯文本内容为 "王五 - 测试工程师"（注意观察：因为是浅克隆，它里面没有 h4 和 p 子标签，直接设文本即可）。
// 5. 使用 prepend 将 thirdMember 插入到 team-box 容器的最开头。
const thirdMember = firstMember.cloneNode(false);
thirdMember.removeAttribute('id');
console.log('测试打印:' + thirdMember.textContent);
thirdMember.textContent = "王五 - 测试工程师";
teamBox.prepend(thirdMember);