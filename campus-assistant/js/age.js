/* ============================================================
   校园助手 · 成年判断（模块4：三元表达式）
   功能：输入年龄，用三元表达式判断 "成年 / 未成年"
   知识点：条件 ? 成立 : 不成立（简写 if 双分支）
   配套页面：pages/age.html
   ============================================================ */

/* ---------- 1. 拿到页面元素 ---------- */
const formEl = document.getElementById('age-form');
const ageInput = document.getElementById('age-input');
const resultEl = document.getElementById('age-result');
const exprEl = document.getElementById('age-expr');
const noteEl = document.getElementById('age-note');
const tipEl = document.getElementById('age-tip');
const codeAgeEl = document.getElementById('code-age');
const codeTrueEl = document.getElementById('code-true');
const codeFalseEl = document.getElementById('code-false');

/* ---------- 2. 判断并更新页面 ---------- */
function check() {
  const age = Number(ageInput.value); // 把输入框的字符串转成数字

  // 简单校验：空 / 不是数字 / 超出范围，都提示重新输入
  if (ageInput.value === '' || isNaN(age) || age < 0 || age > 150) {
    tipEl.textContent = '请输入 0 ~ 150 之间的有效年龄';
    return;
  }
  tipEl.textContent = '';

  // 三元表达式（简写 if 双分支），与课件一致
  const res = age >= 18 ? '成年' : '未成年';
  console.log(res);

  // 更新结果卡片：看看取到的是哪一边
  const adult = res === '成年';
  resultEl.textContent = (adult ? '🎉 ' : '🌱 ') + res;
  exprEl.textContent = age + ' >= 18 ? "成年" : "未成年"';
  noteEl.textContent = adult ? '条件成立（true），取 ? 前面的值' : '条件不成立（false），取 : 后面的值';

  // 同步课件代码：改掉 age，高亮取到的分支
  codeAgeEl.textContent = age;
  codeTrueEl.classList.toggle('hit', adult);
  codeFalseEl.classList.toggle('hit', !adult);
}

/* ---------- 3. 事件：点按钮或按回车都会提交表单 ---------- */
formEl.addEventListener('submit', function (e) {
  e.preventDefault(); // 阻止表单提交刷新页面
  check();
});

/* ---------- 4. 打开页面先按默认年龄 20 判断一次（课件同款） ---------- */
check();
