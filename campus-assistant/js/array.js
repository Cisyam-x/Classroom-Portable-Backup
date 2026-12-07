/* ============================================================
   校园助手 · 数组（模块7：数组）
   功能：课件示例 —— push/pop/unshift/shift 增删、forEach 遍历、
         map 转换、filter 筛选；另配 includes / join 与数组 playground
   知识点：数组是存储多个数据的容器；push/pop 改原数组；
           map/filter 返回新数组，不修改原数组；join 拼字符串；includes 返回布尔
   配套页面：pages/array.html
   ============================================================ */

/* ---------- 1. 课件示例：增删四件套 + forEach 遍历 ---------- */
let fruit = ["香蕉", "橙子"];

fruit.push("葡萄");    // 尾部追加
console.log(fruit); // ['香蕉', '橙子', '葡萄']

fruit.pop();          // 删除最后一个
fruit.unshift("西瓜"); // 头部添加
fruit.shift();        // 删除第一个

// 遍历数组 forEach（经常和函数搭配！）
fruit.forEach(function(item, index){
  console.log(`下标${index}: ${item}`)
})

/* ---------- 2. 课件示例：map 转换 ---------- */
// map: 遍历并返回新数组（不修改原数组）
let numArr = [1,2,3];
let newArr = numArr.map( item => item * 2 )
console.log(newArr) // [2,4,6]

/* ---------- 3. 课件示例（PPT）：高阶方法 forEach / map / filter ---------- */
const courses = ['前端开发', '数据库', '英语'];
courses.forEach(course => console.log(course)); // 遍历
const names = courses.map(c => `课程: ${c}`); // 转换
const longNames = courses.filter(c => c.length > 3); // 筛选

/* ---------- 4. 页面展示增强 ----------
   只有 pages/array.html 里有对应元素时才运行；
   课件的空白页（只引本文件）会自动跳过这一段，
   控制台保持课件同款 7 行：fruit 数组 / 下标0 / 下标1 / [2,4,6] / 三门课 */
const listEl = document.getElementById('arr-list')
if (listEl) {
  const resultEl = document.getElementById('arr-result')
  const exprEl = document.getElementById('arr-expr')
  const foreachEl = document.getElementById('arr-foreach')
  const inputEl = document.getElementById('arr-input')
  const tipEl = document.getElementById('arr-tip')
  const mapForm = document.getElementById('map-form')
  const mapK = document.getElementById('map-k')
  const mapOut = document.getElementById('map-out')
  const filterForm = document.getElementById('filter-form')
  const filterN = document.getElementById('filter-n')
  const filterOut = document.getElementById('filter-out')
  const namesOut = document.getElementById('names-out')
  const incForm = document.getElementById('inc-form')
  const incInput = document.getElementById('inc-input')
  const incOut = document.getElementById('inc-out')
  const joinBtn = document.getElementById('join-btn')
  const joinOut = document.getElementById('join-out')

  /* 渲染 fruit 当前状态 + forEach 遍历结果（不打印控制台） */
  function renderFruit() {
    listEl.textContent = ''
    fruit.forEach(function (item, index) {
      const li = document.createElement('li')
      li.className = 'arr-item'
      const idx = document.createElement('span')
      idx.className = 'arr-index'
      idx.textContent = index
      const val = document.createElement('span')
      val.className = 'arr-value'
      val.textContent = item
      li.appendChild(idx)
      li.appendChild(val)
      listEl.appendChild(li)
    })
    foreachEl.textContent = ''
    fruit.forEach(function (item, index) {
      const li = document.createElement('li')
      li.textContent = `下标${index}: ${item}`
      foreachEl.appendChild(li)
    })
    resultEl.textContent = '🍉 ' + fruit.length + ' 项'
    exprEl.textContent = 'fruit = [' + fruit.map(x => "'" + x + "'").join(', ') + ']'
  }

  /* map / filter / includes / join 结果行（不打印控制台） */
  function renderHighOrder() {
    const k = Number(mapK.value)
    const n = Number(filterN.value)
    const mapped = numArr.map(item => item * k)
    const filtered = courses.filter(c => c.length > n)
    mapOut.textContent = 'newArr = [' + mapped.join(', ') + ']（numArr 仍是 [1, 2, 3]）'
    filterOut.textContent = 'longNames = [' + filtered.map(c => "'" + c + "'").join(', ') + ']'
    namesOut.textContent = 'names = [' + names.map(c => "'" + c + "'").join(', ') + ']（map 转换）'
    const word = incInput.value.trim() || '英语'
    incOut.textContent = "courses.includes('" + word + "') → " + courses.includes(word)
    joinOut.textContent = "courses.join(', ') → '" + courses.join(', ') + "'"
  }

  renderFruit()
  renderHighOrder()

  /* playground：push / pop / unshift / shift，每步打印当前数组 */
  function afterChange() {
    console.log(fruit)
    renderFruit()
  }
  document.getElementById('arr-push').addEventListener('click', function () {
    const v = inputEl.value.trim()
    if (v === '') { tipEl.textContent = '先输入要追加的内容'; return }
    tipEl.textContent = ''
    fruit.push(v) // 尾部追加
    inputEl.value = ''
    afterChange()
  })
  document.getElementById('arr-pop').addEventListener('click', function () {
    if (fruit.length === 0) { tipEl.textContent = '数组已空，pop 不到东西'; return }
    tipEl.textContent = ''
    fruit.pop() // 删除最后一个
    afterChange()
  })
  document.getElementById('arr-unshift').addEventListener('click', function () {
    const v = inputEl.value.trim()
    if (v === '') { tipEl.textContent = '先输入要头部添加的内容'; return }
    tipEl.textContent = ''
    fruit.unshift(v) // 头部添加
    inputEl.value = ''
    afterChange()
  })
  document.getElementById('arr-shift').addEventListener('click', function () {
    if (fruit.length === 0) { tipEl.textContent = '数组已空，shift 不到东西'; return }
    tipEl.textContent = ''
    fruit.shift() // 删除第一个
    afterChange()
  })

  /* map：改倍数重算，返回新数组 */
  mapForm.addEventListener('submit', function (e) {
    e.preventDefault()
    const k = Number(mapK.value)
    if (mapK.value === '' || !Number.isFinite(k)) { mapOut.textContent = '请输入数字倍数'; return }
    const mapped = numArr.map(item => item * k)
    console.log(mapped)
    renderHighOrder()
  })

  /* filter：改长度阈值重算，返回新数组 */
  filterForm.addEventListener('submit', function (e) {
    e.preventDefault()
    const n = Number(filterN.value)
    if (filterN.value === '' || !Number.isFinite(n)) { filterOut.textContent = '请输入数字阈值'; return }
    const filtered = courses.filter(c => c.length > n)
    console.log(filtered)
    renderHighOrder()
  })

  /* includes：是否包含，返回布尔 */
  incForm.addEventListener('submit', function (e) {
    e.preventDefault()
    const word = incInput.value.trim() || '英语'
    const r = courses.includes(word)
    console.log("courses.includes('" + word + "') → " + r)
    renderHighOrder()
  })

  /* join：拼接成字符串 */
  joinBtn.addEventListener('click', function () {
    const s = courses.join(', ')
    console.log(s)
    renderHighOrder()
  })
}
