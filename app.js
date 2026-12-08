const form = document.querySelector('#lab-question');
const question = document.querySelector('#question');
const error = document.querySelector('#error');
const status = document.querySelector('#status');

const emptyQuestionMessage = 'Опишите, на каком шаге вы застряли и что уже попробовали.';

form.addEventListener('submit', (event) => {
  event.preventDefault();
  error.textContent = '';
  status.textContent = '';
  question.removeAttribute('aria-invalid');

  if (question.value.trim() === '') {
    error.textContent = emptyQuestionMessage;
    question.setAttribute('aria-invalid', 'true');
    question.focus();
    return;
  }

  status.textContent = 'Вопрос готов. Сохраните его для проверки помощника.';
});
