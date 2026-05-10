let count = 0;
let totalClicks = 0;

const countEl = document.getElementById('count');
const totalEl = document.getElementById('total');
const clickBtn = document.getElementById('clickBtn');
const resetBtn = document.getElementById('resetBtn');
const themeBtn = document.getElementById('themeBtn');
const body = document.body;


clickBtn.addEventListener('click', () => {
  count++;
  totalClicks++;
  
  countEl.textContent = count;
  totalEl.textContent = totalClicks;
  
  
  countEl.style.transform = 'scale(1.3)';
  setTimeout(() => {
    countEl.style.transform = 'scale(1)';
  }, 200);
  

  const colors = ['#ff4d94', '#4d9fff', '#9f4dff', '#ffcc4d'];
  clickBtn.style.background = colors[Math.floor(Math.random() * colors.length)];
});


resetBtn.addEventListener('click', () => {
  count = 0;
  countEl.textContent = '0';
  clickBtn.style.background = '';
});


themeBtn.addEventListener('click', () => {
  body.classList.toggle('dark');
  
  if (body.classList.contains('dark')) {
    themeBtn.textContent = '☀️';
  } else {
    themeBtn.textContent = '🌙';
  }
});


document.addEventListener('keydown', (e) => {
  if (e.key === 'r' || e.key === 'R') {
    resetBtn.click();
  }
  if (e.key === ' ') {
    clickBtn.click();
  }
});