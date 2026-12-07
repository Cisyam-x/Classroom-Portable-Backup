/* ============================================================
   校园助手 · for...of 循环（模块5：循环）
   功能：普通 for...of 只拿值；entries() + 解构赋值拿下标 + 值
   知识点：for...of 是流程控制关键字（ES6），能 break / continue；
           想要【下标 + 值】一起获取，用 数组.entries() 配合 for...of + 解构赋值
   配套页面：pages/forof.html
   ============================================================ */

/* ---------- 1. 课件示例：普通 for...of（只有值，没有下标） ---------- */
const arr = ["张三", "李四", "王五"];
for (let item of arr) {
  console.log(item); // 只能输出元素：张三、李四、王五
}

/* ---------- 2. entries() + for...of + 解构赋值：下标 + 值一起拿 ---------- */
// arr 同上：["张三", "李四", "王五"]
// entries() 返回迭代器，每轮产出 [下标, 值]，用解构赋值一次接住
for (let [index, item] of arr.entries()) {
  console.log('下标:', index, '值:', item);
}

/* ---------- 3. 页面展示增强 ----------
   只有 pages/forof.html 里有对应元素时才运行；
   课件的空白页（只引本文件）会自动跳过这一段，
   控制台保持课件同款输出：3 行值 + 3 行下标和值。 */
const valuesEl = document.getElementById('forof-values')
if (valuesEl) {
  const pairsEl = document.getElementById('forof-pairs')
  const resultEl = document.getElementById('forof-result')
  const exprEl = document.getElementById('forof-expr')
  const breakCheck = document.getElementById('forof-break')
  const continueCheck = document.getElementById('forof-continue')
  const bcRow = document.getElementById('forof-bcrow')
  const bcOut = document.getElementById('forof-bcout')

  /* 普通 for...of：只有值（页面列表也不带下标） */
  function renderValues() {
    valuesEl.textContent = ''
    for (let item of arr) {
      const li = document.createElement('li')
      li.className = 'forof-item'
      const val = document.createElement('span')
      val.className = 'forof-value'
      val.textContent = item
      li.appendChild(val)
      valuesEl.appendChild(li)
    }
    resultEl.textContent = '🚶 遍历 ' + arr.length + ' 人'
    exprEl.textContent = 'for (let item of arr) → 循环体执行 ' + arr.length + ' 次'
  }

  /* entries() + 解构：下标 + 值 */
  function renderPairs() {
    pairsEl.textContent = ''
    for (let [index, item] of arr.entries()) {
      const li = document.createElement('li')
      li.className = 'forof-item'
      const idx = document.createElement('span')
      idx.className = 'forof-index'
      idx.textContent = index
      const val = document.createElement('span')
      val.className = 'forof-value'
      val.textContent = item
      li.appendChild(idx)
      li.appendChild(val)
      pairsEl.appendChild(li)
    }
  }

  /* break / continue 演示：forEach 做不到，for...of 可以 */
  function renderBreakContinue() {
    const out = []
    for (let [index, item] of arr.entries()) {
      if (breakCheck.checked && index === 1) break      // 立即停止，后面不再跑
      if (continueCheck.checked && index === 1) continue // 跳过本轮，进入下一轮
      out.push(index + ':' + item)
    }
    bcOut.textContent = out.length ? out.join(' → ') : '（一轮都没执行）'
    bcRow.classList.toggle('show', breakCheck.checked || continueCheck.checked)
    return out
  }

  /* 打开页面先渲染（不打印控制台） */
  renderValues()
  renderPairs()
  renderBreakContinue()

  /* 勾选 break / continue 时重跑并把结果打印到控制台 */
  function onToggle() {
    const out = renderBreakContinue()
    console.log('break/continue 演示输出:', out.join(' → '))
  }
  breakCheck.addEventListener('change', onToggle)
  continueCheck.addEventListener('change', onToggle)
}
