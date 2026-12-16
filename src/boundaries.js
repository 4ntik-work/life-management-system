'use strict';

const dayBoundaries = (() => {
  const key = 'lms.dayBoundaries.v1';
  const names = ['Ранок', 'День', 'Вечір', 'Кінець дня'];

  function validate(times) {
    if (!Array.isArray(times) || times.length !== 4) {
      return { message: 'Укажіть усі чотири межі.', index: 0 };
    }
    for (let i = 0; i < times.length; i++) {
      if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(times[i])) {
        return { message: 'Укажіть час у форматі ГГ:ХХ.', index: i };
      }
      // Fixed-width HH:MM strings sort in chronological order within one day.
      if (i > 0 && times[i] <= times[i - 1]) {
        return { message: 'Межі мають іти по порядку. «' + names[i] +
          '» має починатися пізніше за ' + times[i - 1] + '.', index: i };
      }
    }
    return null;
  }

  function load() {
    const raw = localStorage.getItem(key);
    if (raw === null) return null;
    const times = JSON.parse(raw);
    if (validate(times)) throw new Error('Некоректні межі');
    return times;
  }

  function save(times) {
    const error = validate(times);
    if (error) return error;
    localStorage.setItem(key, JSON.stringify(times));
    return null;
  }

  return { load, save, validate };
})();
if (typeof module !== 'undefined') module.exports = dayBoundaries;
