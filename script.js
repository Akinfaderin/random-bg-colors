const button = document.getElementById('changeColor');
const body = document.querySelector('body');

button.addEventListener('click', () => {
  const r = Math.floor(Math.random() * 255);
  const g = Math.floor(Math.random() * 255);
  const b = Math.floor(Math.random() * 255);
  body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
});
