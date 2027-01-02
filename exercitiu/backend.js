const button = document.getElementById("darkModeButton");

button.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  document.body.classList.toggle('light-mode');
});