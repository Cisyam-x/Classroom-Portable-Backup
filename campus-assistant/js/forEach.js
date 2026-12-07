/* ============================================================
   校园助手 · forEach 遍历数组（模块5：循环）
   功能：用 forEach 遍历水果数组，输出每一项的下标和值
   知识点：forEach 是数组方法，专门遍历数组，语法简洁；
           不能用 break / continue 跳出；不是流程控制关键字
   配套页面：pages/forEach.html
   ============================================================ */

/* ---------- 1. 课件示例：function 回调版 ---------- */
const arr = ['苹果','香蕉','橙子']
arr.forEach(function(item, index){
  console.log('forEach 下标:', index, '值:', item)
})

/* ---------- 2. 课件示例：箭头函数简写 ---------- */
// 箭头函数简写
arr.forEach((item,index)=>console.log(index,item))
const arr1 = ["张三", "李四", "王五"];
for (let item of arr1) {
  console.log(item); // 只能输出元素: 张三、李四、王五
}
// 定义函数: 计算两个数的和
function add(a, b) {
  // a、b 叫形参 (形式参数)
  let sum = a + b;
  return sum; // return 返回结果, 函数到此结束
}

// 调用函数: 传入实参
let res = add(10, 20);
console.log(res); // 输出 30

/* ---------- 3. 页面展示增强 ----------
   只有 pages/forEach.html 里有对应元素时才运行；
   课件的空白页（只引本文件）会自动跳过这一段，
   控制台输出保持和课件一模一样的 6 行。 */
const listEl = document.getElementById('foreach-list')
if (listEl) {
  const resultEl = document.getElementById('foreach-result')
  const exprEl = document.getElementById('foreach-expr')
  const formEl = document.getElementById('foreach-form')
  const inputEl = document.getElementById('foreach-input')
  const tipEl = document.getElementById('foreach-tip')

  /* 把数组每一项渲染成页面上的列表（不打印控制台） */
  function renderList() {
    listEl.textContent = ''
    arr.forEach(function (item, index) {
      const li = document.createElement('li')
      li.className = 'foreach-item'

      const idx = document.createElement('span')
      idx.className = 'foreach-index'
      idx.textContent = index

      const val = document.createElement('span')
      val.className = 'foreach-value'
      val.textContent = item

      li.appendChild(idx)
      li.appendChild(val)
      listEl.appendChild(li)
    })
    resultEl.textContent = '🍎 共 ' + arr.length + ' 项'
    exprEl.textContent = 'arr.length = ' + arr.length + ' → forEach 回调执行 ' + arr.length + ' 次'
  }

  /* 打开页面先渲染一次 */
  renderList()

  /* 添加一项并重跑：控制台会再输出课件同款的两轮 forEach */
  formEl.addEventListener('submit', function (e) {
    e.preventDefault() // 阻止表单提交刷新页面
    const value = inputEl.value.trim()
    if (value === '') {
      tipEl.textContent = '请先输入要添加的内容，再点"添加并重跑"'
      return
    }
    tipEl.textContent = ''
    arr.push(value) // const 声明的数组仍可 push：绑定不变，内容可变
    inputEl.value = ''

    arr.forEach(function(item, index){
      console.log('forEach 下标:', index, '值:', item)
    })
    arr.forEach((item,index)=>console.log(index,item))
    renderList()
  })
}
