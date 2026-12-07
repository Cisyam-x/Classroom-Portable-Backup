/* ============================================================
   校园助手 · 函数（模块6：函数）
   功能：定义并调用 add 求和函数；实测函数提升、return 默认值、函数表达式
   知识点：function 关键字定义；先定义后调用，声明式函数有函数提升；
           return 负责返回值，不写 return 默认返回 undefined；
           函数表达式没有提升，必须先定义后调用
   配套页面：pages/function.html
   ============================================================ */

/* ---------- 1. 课件示例：函数声明 ---------- */
// 定义函数: 计算两个数的和
function add(a, b) {
  // a、b 叫形参 (形式参数)
  let sum = a + b;
  return sum; // return 返回结果, 函数到此结束
}

// 调用函数: 传入实参
let res = add(10, 20);
console.log(res); // 输出 30

/* ---------- 2. 三个要点实测（只计算，不打印） ---------- */
// 要点1：函数提升 —— 先调用、后定义（声明式才可以）
const hoistRes = hoistedAdd(1, 2);
function hoistedAdd(a, b) {
  return a + b;
}

// 要点2：不写 return，默认返回 undefined
function noReturn() {
  let x = 1; // 只做事，不返回
}
const undefRes = noReturn();

// 要点3：函数表达式没有提升 —— 定义前调用会报错
const addExpr = function (a, b) {
  return a + b;
};
const exprOk = addExpr(3, 4); // 先定义后调用，正常
let exprErr = '';
try {
  notYet(1, 2); // 定义前调用：const 还没初始化 → ReferenceError
} catch (e) {
  exprErr = e.name;
}
const notYet = function (a, b) {
  return a + b;
};

/* ---------- 3. 页面展示增强 ----------
   只有 pages/function.html 里有对应元素时才运行；
   课件的空白页（只引本文件）会自动跳过这一段，
   控制台保持课件同款输出：30 */
const resultEl = document.getElementById('func-result')
if (resultEl) {
  const exprEl = document.getElementById('func-expr')
  const formEl = document.getElementById('func-form')
  const aInput = document.getElementById('func-a')
  const bInput = document.getElementById('func-b')
  const tipEl = document.getElementById('func-tip')
  const hoistEl = document.getElementById('func-hoist')
  const undefEl = document.getElementById('func-undef')
  const exprOkEl = document.getElementById('func-expr-ok')
  const exprErrEl = document.getElementById('func-expr-err')
  const printCheck = document.getElementById('func-print')

  /* 把三个实测结果渲染到页面（不打印控制台） */
  function renderDemos() {
    hoistEl.textContent = 'hoistedAdd(1, 2) = ' + hoistRes + ' → 先调用、后定义也能跑 ✔'
    undefEl.textContent = 'noReturn() = ' + undefRes + ' → 不写 return 的默认返回值'
    exprOkEl.textContent = 'addExpr(3, 4) = ' + exprOk + ' → 先定义、后调用 ✔'
    exprErrEl.textContent = '定义前调用 notYet(1, 2) → ' + exprErr + ' → 函数表达式没有提升 ✘'
  }
  renderDemos()

  /* 勾选后把实测结果也打印到控制台 */
  printCheck.addEventListener('change', function () {
    if (printCheck.checked) {
      console.log('函数提升:', hoistEl.textContent)
      console.log('不写 return:', undefEl.textContent)
      console.log('函数表达式:', exprOkEl.textContent)
      console.log('函数表达式:', exprErrEl.textContent)
    }
  })

  /* 表单：传入实参调用 add，更新结果卡片 */
  formEl.addEventListener('submit', function (e) {
    e.preventDefault() // 阻止表单提交刷新页面
    const a = Number(aInput.value)
    const b = Number(bInput.value)
    if (aInput.value === '' || bInput.value === '' || !Number.isFinite(a) || !Number.isFinite(b)) {
      tipEl.textContent = '请输入两个数字（形参 a、b 接收实参）'
      return
    }
    tipEl.textContent = ''
    const r = add(a, b) // 调用函数: 传入实参
    console.log(r)
    resultEl.textContent = '🧮 ' + r
    exprEl.textContent = 'add(' + a + ', ' + b + ') → return sum'
  })
}
