const toggleButton = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

const savedTheme = localStorage.getItem('theme');

if (savedTheme) {
  htmlElement.setAttribute('data-theme', savedTheme);
}

toggleButton.addEventListener('click', () => {
  let currentTheme = htmlElement.getAttribute('data-theme');
  let newTheme = (currentTheme === 'dark') ? 'light' : 'dark';
  htmlElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
});

const projectsA = document.getElementById('projectsA');
const projects = document.getElementById('projectssec');
let leaveTimeout;

projectsA.addEventListener('mouseenter', () => {
  clearTimeout(leaveTimeout);
  projects.style.display = 'flex';
});

projectsA.addEventListener('mouseleave', () => {
  leaveTimeout = setTimeout(() => {
    projects.style.display = 'none';
  }, 300);
});

projects.addEventListener('mouseenter', () => {
  clearTimeout(leaveTimeout);
});

projects.addEventListener('mouseleave', () => {
  leaveTimeout = setTimeout(() => {
    projects.style.display = 'none';
  }, 300);
});