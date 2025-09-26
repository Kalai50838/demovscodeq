const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;


    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      if (savedTheme === 'light') {
        body.classList.remove('dark');
      } else {
        body.classList.add('dark');
      }
    }

    themeToggleBtn.addEventListener('click', () => {
      body.classList.toggle('dark');
      if (body.classList.contains('dark')) {
        localStorage.setItem('theme', 'dark');
        themeToggleBtn.textContent = "🌙 Theme";
      } else {
        localStorage.setItem('theme', 'light');
        themeToggleBtn.textContent = "☀️ Theme";
      }
    });