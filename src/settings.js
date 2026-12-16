'use strict';

const form = document.querySelector('form');
const fields = [...form.querySelectorAll('input')];
const statusBox = document.querySelector('#status');
const timeline = document.querySelector('#timeline');

const bars = timeline.querySelectorAll('i');
const labels = timeline.querySelectorAll('span');
const periods = ['Ранок', 'День', 'Вечір'];
const MINUTES_PER_HOUR = 60;

function notify(text, error = false) {
  statusBox.classList.toggle('error', error);
  statusBox.textContent = text;
}

function readTimes() {
  return fields.map(input => input.value);
}

function toMinutes(time) {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * MINUTES_PER_HOUR + minutes;
}

function formatDuration(duration) {
  const hours = Math.floor(duration / MINUTES_PER_HOUR);
  const minutes = duration % MINUTES_PER_HOUR;
  return (hours ? hours + ' год ' : '') + (minutes ? minutes + ' хв' : '');
}

function preview() {
  const times = readTimes();
  timeline.hidden = Boolean(dayBoundaries.validate(times));
  if (timeline.hidden) return;
  const minutes = times.map(toMinutes);
  bars.forEach((bar, i) => {
    const duration = minutes[i + 1] - minutes[i];
    bar.style.flexGrow = duration;
    labels[i].textContent = periods[i] + ' · ' + formatDuration(duration);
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
