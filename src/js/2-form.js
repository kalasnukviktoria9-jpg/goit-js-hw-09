const STORAGE_KEY = 'feedback-form-state';

const form = document.querySelector('.feedback-form');
let formState = { email: '', message: '' };

// Відновлення стану після завантаження
const saved = localStorage.getItem(STORAGE_KEY);
if (saved) {
  try {
    const parsed = JSON.parse(saved);
    formState.email = parsed.email ?? '';
    formState.message = parsed.message ?? '';
  } catch (error) {
    console.error('Invalid data in localStorage', error);
  }
}
form.elements.email.value = formState.email;
form.elements.message.value = formState.message;

// Делегування події input
form.addEventListener('input', event => {
  const { name, value } = event.target;
  if (!(name in formState)) return;

  formState[name] = value.trim();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(formState));
});

// Сабміт
form.addEventListener('submit', event => {
  event.preventDefault();

  if (!formState.email || !formState.message) {
    alert('Fill please all fields');
    return;
  }

  console.log(formState);

  localStorage.removeItem(STORAGE_KEY);
  form.reset();
  formState = { email: '', message: '' };
});
