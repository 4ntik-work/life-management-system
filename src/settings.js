'use strict';

const form = document.querySelector('form');
const fields = [...form.querySelectorAll('input')];
const statusBox = document.querySelector('#status');
const timeline = document.querySelector('#timeline');

function notify(text, error = false) {
  statusBox.classList.toggle('error', error);
  statusBox.textContent = text;
}

function readTimes() {
  return fields.map(input => input.value);
}

function preview() {
  const times = readTimes();
  timeline.hidden = Boolean(dayBoundaries.validate(times));
  if (timeline.hidden) return;
  const minutes = times.map(time => {
    const [h, m] = time.split(':').map(Number);
    return h * 60 + m;
  });
  timeline.querySelectorAll('i').forEach((bar, i) => {
    const duration = minutes[i + 1] - minutes[i];
    bar.style.flexGrow = duration;
    const h = Math.floor(duration / 60);
    const m = duration % 60;
    const label = ['Ранок', 'День', 'Вечір'][i];
    timeline.querySelectorAll('span')[i].textContent =
      label + ' · ' + (h ? h + ' год ' : '') + (m ? m + ' хв' : '');
  });
}

form.addEventListener('input', () => {
  fields.forEach(input => input.removeAttribute('aria-invalid'));
  notify('');
  preview();
});

form.addEventListener('submit', event => {
  event.preventDefault();
  try {
    const error = dayBoundaries.save(readTimes());
    if (error) {
      const input = fields[error.index];
      input.setAttribute('aria-invalid', 'true');
      input.focus();
      notify(error.message, true);
      return;
    }
    notify('Налаштування збережено.');
  } catch {
    notify('Не вдалося зберегти межі. Перевірте доступ до сховища браузера.', true);
  }
});

try {
  const saved = dayBoundaries.load();
  if (saved) fields.forEach((field, i) => { field.value = saved[i]; });
  preview();
} catch {
  notify('Не вдалося прочитати налаштування. Введіть межі повторно.', true);
}
