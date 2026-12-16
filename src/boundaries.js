'use strict';

const dayBoundaries = (() => {
  const key = 'lms.dayBoundaries.v1';
  const names = ['Ранок', 'День', 'Вечір', 'Кінець дня'];

  const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;

  function validateField(times, i) {
    const value = times[i];
    if (typeof value !== 'string' || !TIME_PATTERN.test(value)) {
      return { message: 'Укажіть час у форматі ГГ:ХХ.', index: i };
    }
    // Fixed-width HH:MM strings sort in chronological order within one day.
    if (i > 0 && value <= times[i - 1]) {
      return { message: 'Межі мають іти по порядку. Значення поля «' + names[i] +
        '» має бути пізнішим за ' + times[i - 1] + '.', index: i };
    }
    return null;
  }

  function validate(times) {
    if (!Array.isArray(times) || times.length !== names.length) {
      return { message: 'Укажіть усі чотири межі.', index: 0 };
    }
    for (let i = 0; i < times.length; i++) {
      const error = validateField(times, i);
      if (error) return error;
    }
    return null;
  }

  function load(storage = localStorage) {
    const raw = storage.getItem(key);
    if (raw === null) return null;
    const times = JSON.parse(raw);
    if (validate(times)) throw new Error('Некоректні межі');
    return times;
  }

  function save(times, storage = localStorage) {
    const error = validate(times);
    if (error) return error;
    storage.setItem(key, JSON.stringify(times));
    return null;
  }

  return { load, save, validate };
})();
if (typeof module !== 'undefined') module.exports = dayBoundaries;
