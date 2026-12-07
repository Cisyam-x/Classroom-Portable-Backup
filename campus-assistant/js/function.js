/* ============================================================
   校园助手 · 函数（模块6：函数）
   功能：课件四例 —— 声明 add、表达式 sub、箭头 mul、默认参数 sayHello；
         另实测函数提升、return 默认值、表达式无提升
   知识点：function 关键字定义；声明式有函数提升，表达式没有；
           return 负责返回值，不写默认 undefined；
           箭头函数简写适合回调；缺省时默认参数生效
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

/* ---------- 2. 课件示例：函数表达式 ---------- */
const sub = function(a, b) {
  return a - b;
}
console.log(sub(50, 18)); // 32
// 没有提升，必须先定义再调用

/* ---------- 3. 课件示例：ES6 箭头函数（简写，适合回调） ---------- */
const mul = (a, b) => a * b;
console.log(mul(6, 7)); // 42

/* ---------- 4. 课件示例：无参函数、带默认参数 ---------- */
function sayHello(name = "同学") {
  console.log(`你好, ${name}!`);
}
sayHello();         // 你好, 同学!（默认参数生效）
sayHello("吴同学"); // 你好, 吴同学!（传参覆盖默认值）

/* ---------- 5. 要点实测（只计算，不打印） ---------- */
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

/* ---------- 6. 页面展示增强 ----------
   只有 pages/function.html 里有对应元素时才运行；
   课件的空白页（只引本文件）会自动跳过这一段，
   控制台保持课件同款 5 行：30 / 32 / 42 / 你好, 同学! / 你好, 吴同学! */
const resultEl = document.getElementById('func-result')
if (resultEl) {
  const exprEl = document.getElementById('func-expr')
  const formEl = document.getElementById('func-form')
  const aInput = document.getElementById('func-a')
  const bInput = document.getElementById('func-b')
  const tipEl = document.getElementById('func-tip')
  const subForm = document.getElementById('sub-form')
  const subA = document.getElementById('sub-a')
  const subB = document.getElementById('sub-b')
  const subTip = document.getElementById('sub-tip')
  const subOut = document.getElementById('sub-out')
  const mulForm = document.getElementById('mul-form')
  const mulA = document.getElementById('mul-a')
  const mulB = document.getElementById('mul-b')
  const mulTip = document.getElementById('mul-tip')
  const mulOut = document.getElementById('mul-out')
  const helloForm = document.getElementById('hello-form')
  const helloName = document.getElementById('hello-name')
  const helloOut = document.getElementById('hello-out')
  const hoistEl = document.getElementById('func-hoist')
  const undefEl = document.getElementById('func-undef')
  const exprOkEl = document.getElementById('func-expr-ok')
  const exprErrEl = document.getElementById('func-expr-err')
  const printCheck = document.getElementById('func-print')

  /* 两个数字输入校验：合法返回 [a, b]，否则提示并返回 null */
  function readNums(aEl, bEl, tip) {
    const a = Number(aEl.value)
    const b = Number(bEl.value)
    if (aEl.value === '' || bEl.value === '' || !Number.isFinite(a) || !Number.isFinite(b)) {
      tip.textContent = '请输入两个数字（形参接收实参）'
      return null
    }
    tip.textContent = ''
    return [a, b]
  }

  /* 把实测结果渲染到页面（不打印控制台） */
  function renderDemos() {
    hoistEl.textContent = 'hoistedAdd(1, 2) = ' + hoistRes + ' → 先调用、后定义也能跑 ✔'
    undefEl.textContent = 'noReturn() = ' + undefRes + ' → 不写 return 的默认返回值'
    exprOkEl.textContent = 'addExpr(3, 4) = ' + exprOk + ' → 先定义、后调用 ✔'
    exprErrEl.textContent = '定义前调用 notYet(1, 2) → ' + exprErr + ' → 函数表达式没有提升 ✘'
    subOut.textContent = 'sub(50, 18) = ' + sub(50, 18)
    mulOut.textContent = 'mul(6, 7) = ' + mul(6, 7)
    helloOut.textContent = 'sayHello() → 你好, 同学!（不传参，默认参数生效）'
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

  /* 表单1：传入实参调用 add，更新结果卡片 */
  formEl.addEventListener('submit', function (e) {
    e.preventDefault() // 阻止表单提交刷新页面
    const nums = readNums(aInput, bInput, tipEl)
    if (!nums) return
    const r = add(nums[0], nums[1]) // 调用函数: 传入实参
    console.log(r)
    resultEl.textContent = '🧮 ' + r
    exprEl.textContent = 'add(' + nums[0] + ', ' + nums[1] + ') → return sum'
  })

  /* 表单2：调用函数表达式 sub */
  subForm.addEventListener('submit', function (e) {
    e.preventDefault()
    const nums = readNums(subA, subB, subTip)
    if (!nums) return
    const r = sub(nums[0], nums[1])
    console.log(r)
    subOut.textContent = 'sub(' + nums[0] + ', ' + nums[1] + ') = ' + r
  })

  /* 表单3：调用箭头函数 mul */
  mulForm.addEventListener('submit', function (e) {
    e.preventDefault()
    const nums = readNums(mulA, mulB, mulTip)
    if (!nums) return
    const r = mul(nums[0], nums[1])
    console.log(r)
    mulOut.textContent = 'mul(' + nums[0] + ', ' + nums[1] + ') = ' + r
  })

  /* 表单4：sayHello —— 空输入走默认参数 */
  helloForm.addEventListener('submit', function (e) {
    e.preventDefault()
    const name = helloName.value.trim()
    if (name === '') {
      sayHello() // 不传参 → 默认参数 "同学"
      helloOut.textContent = 'sayHello() → 你好, 同学!（不传参，默认参数生效）'
    } else {
      sayHello(name) // 传参覆盖默认值
      helloOut.textContent = 'sayHello("' + name + '") → 你好, ' + name + '!（传参覆盖默认值）'
    }
  })
}
