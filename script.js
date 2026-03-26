// Theme Toggle Functionality
const darkLightToggle = document.getElementById('darkLightToggle');
const colorBtns = document.querySelectorAll('.color-btn');
const html = document.documentElement;

// Load saved preferences
const savedTheme = localStorage.getItem('theme') || 'light';
const savedColor = localStorage.getItem('color') || 'yellow';

html.setAttribute('data-theme', savedTheme);
html.setAttribute('data-color', savedColor);
updateThemeButton(savedTheme);
updateColorButtons(savedColor);

// Dark/Light Toggle
if (darkLightToggle) {
  darkLightToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeButton(newTheme);
  });
}

// Color Selection
colorBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const color = btn.getAttribute('data-color');
    html.setAttribute('data-color', color);
    localStorage.setItem('color', color);
    updateColorButtons(color);
  });
});

function updateThemeButton(theme) {
  if (darkLightToggle) {
    if (theme === 'dark') {
      darkLightToggle.textContent = '☀️ Light';
    } else {
      darkLightToggle.textContent = '🌙 Dark';
    }
  }
}

function updateColorButtons(color) {
  colorBtns.forEach(btn => {
    btn.classList.remove('active');
    if (btn.getAttribute('data-color') === color) {
      btn.classList.add('active');
    }
  });
}