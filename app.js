const form = document.querySelector('#lab-question');
const question = document.querySelector('#question');
const error = document.querySelector('#error');
const status = document.querySelector('#status');

const emptyQuestionMessage = 'Укажите номер лабораторной, команду запуска и первую ошибку.';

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
