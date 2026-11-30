/* ============================================================
   校园助手 · 校园时钟（模块4：流程控制）
   功能：每秒自动刷新当前时间，并按小时显示问候语
   知识点：if / else if / else、switch、三元运算符、真值与假值
   配套页面：pages/clock.html
   ============================================================ */

/* ---------- 1. 工具函数 ---------- */

// 补零：三元运算符（简写 if-else），9 -> '09'，12 -> '12'
function pad(n) {
  return n < 10 ? '0' + n : '' + n;
}

// 问候语：if / else if / else（与课件示例一致）
function getGreeting(hour) {
  if (hour < 12) {
    return '上午好';
  } else if (hour < 18) {
    return '下午好';
  } else {
    return '晚上好';
  }
}

// 星期：switch 分支（getDay() 返回 0~6，0 代表星期日）
function getWeekday(day) {
  let week;
  switch (day) {
    case 0: week = '星期日'; break;
    case 1: week = '星期一'; break;
    case 2: week = '星期二'; break;
    case 3: week = '星期三'; break;
    case 4: week = '星期四'; break;
    case 5: week = '星期五'; break;
    case 6: week = '星期六'; break;
    default: week = '未知';
  }
  return week;
}

/* ---------- 2. 拿到页面元素 ---------- */
const timeEl = document.getElementById('clock-time');
const dateEl = document.getElementById('clock-date');
const greetingEl = document.getElementById('clock-greeting');
const hourEl = document.getElementById('hour-now');
const ruleEls = [
  document.getElementById('rule-morning'),
  document.getElementById('rule-afternoon'),
  document.getElementById('rule-evening')
];

// 记录上一次的问候语：变化时才往控制台打印，避免每秒刷屏
let lastGreeting = '';

/* ---------- 3. 刷新页面 ---------- */
function update() {
  const now = new Date();
  const hour = now.getHours();

  // 时间：HH:MM:SS
  timeEl.textContent = pad(hour) + ':' + pad(now.getMinutes()) + ':' + pad(now.getSeconds());

  // 日期：2026年11月30日 · 星期一
  dateEl.textContent = now.getFullYear() + '年' + (now.getMonth() + 1) + '月' + now.getDate() + '日 · ' + getWeekday(now.getDay());

  // 问候：图标用三元运算符；空字符串 '' 是假值，|| 取右边的兜底值
  const greeting = getGreeting(hour);
  const icon = hour < 12 ? '🌅' : (hour < 18 ? '☀️' : '🌙');
  const nickname = '';
  const who = nickname || '同学';
  greetingEl.textContent = icon + ' ' + greeting + '，' + who + '！';

  // 控制台也打印问候语
  if (greeting !== lastGreeting) {
    console.log(greeting + '!');
    lastGreeting = greeting;
  }

  // 课件同款变量：显示当前小时，并高亮命中的分支
  hourEl.textContent = hour;
  ruleEls[0].classList.toggle('active', hour < 12);
  ruleEls[1].classList.toggle('active', hour >= 12 && hour < 18);
  ruleEls[2].classList.toggle('active', hour >= 18);
}

/* ---------- 4. 先立刻显示一次，再每秒自动刷新 ---------- */
update();
setInterval(update, 1000);
