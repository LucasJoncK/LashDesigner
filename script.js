// Pequena animação de entrada nos botões
const buttons = document.querySelectorAll('.btn');
buttons.forEach((btn, i) => {
  btn.style.animation = `fadeUp 0.5s ease ${i * 0.2}s forwards`;
});

const style = document.createElement('style');
style.innerHTML = `
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(15px); }
  to { opacity: 1; transform: translateY(0); }
}
`;
document.head.appendChild(style);
