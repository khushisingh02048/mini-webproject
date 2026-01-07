document.addEventListener('DOMContentLoaded',()=>{
  // set year
  const y = new Date().getFullYear(); document.getElementById('year').textContent = y;

  const toggle = document.getElementById('theme-toggle');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const saved = localStorage.getItem('theme');
  if(saved==='light') document.body.classList.remove('dark');
  if(saved==='light') document.body.classList.add('light');
  if(!saved && !prefersDark) document.body.classList.add('light');

  toggle.addEventListener('click',()=>{
    const isLight = document.body.classList.toggle('light');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
    toggle.textContent = isLight ? '☀️' : '🌙';
  });

  // smooth scrolling for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      const href = a.getAttribute('href'); if(href==="#") return;
      const el = document.querySelector(href); if(el){ e.preventDefault(); el.scrollIntoView({behavior:'smooth',block:'start'}); }
    });
  });
});
