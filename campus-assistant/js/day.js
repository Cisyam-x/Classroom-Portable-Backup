/* ============================================================
   校园助手 · 星期判断（模块4：switch 语句）
   功能：输入 day，用 switch 等值匹配星期
   知识点：switch 适合等值匹配，不适合范围判断；
           case 后必须 break，否则会"穿透"继续执行下一个 case
   配套页面：pages/day.html
   ============================================================ */

/* ---------- 1. 拿到页面元素 ---------- */
const formEl = document.getElementById('day-form');
const dayInput = document.getElementById('day-input');
const resultEl = document.getElementById('day-result');
const exprEl = document.getElementById('day-expr');
const noteEl = document.getElementById('day-note');
const tipEl = document.getElementById('day-tip');
const codeDayEl = document.getElementById('code-day');
const caseEls = [
  document.getElementById('case-1'),
  document.getElementById('case-2'),
  document.getElementById('case-3'),
  document.getElementById('case-default')
];
const fallCheck = document.getElementById('fall-check');
const fallRow = document.getElementById('fall-row');
const fallOutEl = document.getElementById('fall-out');

/* ---------- 2. 带 break 的 switch：等值匹配，命中即停 ---------- */
function getDayName(day) {
  let name;
  switch (day) {
    case 1: name = '周一'; break; // 必须break，否则会穿透
    case 2: name = '周二'; break;
    case 3: name = '周三'; break;
    default: name = '其他';
  }
  return name;
}

/* ---------- 3. 去掉 break 的 switch：观察"穿透" ---------- */
function fallThrough(day) {
  const out = [];
  switch (day) {
    case 1: out.push('周一'); // 没有 break，一路向下执行
    case 2: out.push('周二');
    case 3: out.push('周三');
    default: out.push('其他');
  }
  return out;
}

/* ---------- 4. 判断并更新页面 ---------- */
function check() {
  const day = Number(dayInput.value); // 把输入框的字符串转成数字

  // 简单校验：空 / 不是整数 / 超出范围，都提示重新输入
  if (dayInput.value === '' || !Number.isInteger(day) || day < 0 || day > 99) {
    tipEl.textContent = '请输入 0 ~ 99 之间的整数（4 及以上会走 default）';
    return;
  }
  tipEl.textContent = '';

  // switch 等值匹配（与课件一致），并打印结果
  const name = getDayName(day);
  console.log(name);

  // 更新结果卡片
  const matched = name !== '其他';
  resultEl.textContent = (matched ? '✅ ' : '🗓️ ') + name;
  exprEl.textContent = 'day = ' + day + ' → switch (day) 等值匹配';
  noteEl.textContent = matched ? '命中 case ' + day + '，break 后立即停止' : '没有 case 匹配，走 default 分支';

  // 同步课件代码：改掉 day，高亮命中的 case
  codeDayEl.textContent = day;
  caseEls[0].classList.toggle('hit', day === 1);
  caseEls[1].classList.toggle('hit', day === 2);
  caseEls[2].classList.toggle('hit', day === 3);
  caseEls[3].classList.toggle('hit', !matched);

  // 穿透演示：勾选后运行"没有 break"的版本，会连续打印
  if (fallCheck.checked) {
    const out = fallThrough(day);
    for (let i = 0; i < out.length; i++) {
      console.log(out[i]);
    }
    fallOutEl.textContent = out.join(' → ');
    fallRow.classList.add('show');
  } else {
    fallRow.classList.remove('show');
  }
}

/* ---------- 5. 事件：提交表单 / 勾选穿透演示 ---------- */
formEl.addEventListener('submit', function (e) {
  e.preventDefault(); // 阻止表单提交刷新页面
  check();
});
fallCheck.addEventListener('change', check);

/* ---------- 6. 打开页面先按课件默认 day = 3 判断一次 ---------- */
check();
