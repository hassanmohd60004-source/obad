(function () {
  // Simple client-side password gate (not secure for production)
  const PASSWORD = 'obad123';
  const AUTH_KEY = 'auth_ok_v1';
  const overlay = document.getElementById('authOverlay');
  const form = document.getElementById('authForm');
  const input = document.getElementById('authInput');
  const errorEl = document.getElementById('authError');
  const root = document.documentElement;
  const hasAuth = localStorage.getItem(AUTH_KEY) === '1';
  if (overlay && form && input) {
    if (!hasAuth) {
      overlay.hidden = false;
      // Prevent background scroll
      document.body.style.overflow = 'hidden';
      input.focus();
    }
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = (input.value || '').trim();
      if (val === PASSWORD) {
        localStorage.setItem(AUTH_KEY, '1');
        overlay.hidden = true;
        document.body.style.overflow = '';
      } else {
        errorEl.textContent = 'كلمة المرور غير صحيحة';
        input.select();
      }
    });
  }
  const navToggle = document.querySelector('.nav-toggle');
  const navList = document.querySelector('.nav-list');
  if (navToggle && navList) {
    navToggle.addEventListener('click', () => {
      const isOpen = navList.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    // close when clicking outside or on a link
    document.addEventListener('click', (e) => {
      if (!navList.contains(e.target) && !navToggle.contains(e.target)) {
        navList.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
    navList.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        navList.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    root.classList.add('dark');
  }
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      root.classList.toggle('dark');
      const isDark = root.classList.contains('dark');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      themeToggle.textContent = isDark ? '☀️' : '🌙';
    });
    // initialize icon
    themeToggle.textContent = root.classList.contains('dark') ? '☀️' : '🌙';
  }

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const copyBtn = document.getElementById('copyEmail');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = 'contact@example.com';
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = 'تم النسخ ✓';
        setTimeout(() => (copyBtn.textContent = 'نسخ البريد'), 1500);
      } catch {
        window.prompt('انسخ البريد يدويًا:', email);
      }
    });
  }
})();


