const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Abrir menú' : 'Cerrar menú');
  navigation.classList.toggle('is-open', !isOpen);
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Abrir menú');
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

const quizButtons = document.querySelectorAll('.quiz-options button');
const quizMessage = document.querySelector('#quiz-message');

quizButtons.forEach((button) => {
  button.addEventListener('click', () => {
    quizButtons.forEach((option) => option.classList.remove('correct-answer', 'wrong-answer'));
    const isCorrect = button.dataset.answer === 'correct';
    button.classList.add(isCorrect ? 'correct-answer' : 'wrong-answer');
    quizMessage.textContent = isCorrect
      ? '¡Correcto! La RAM guarda temporalmente los datos que estás usando.'
      : 'Inténtalo otra vez. La RAM funciona como espacio temporal de trabajo.';
  });
});
