# Project Portfolio: Life Management System (LMS)

LMS допомагає планувати день з урахуванням доступного часу. У поточній версії користувач задає межі частин доби, бачить тривалість кожної частини та зберігає налаштування у браузері. Планування задач і таймер описані у вимогах.

## Команда

| Учасник | Роль |
| --- | --- |
| Шемшур Сергій Олексійович | Project Lead, Analyst, Developer |

## Репозиторій

[Код і документація](https://github.com/4ntik-work/life-management-system) · [Історія комітів](https://github.com/4ntik-work/life-management-system/commits/main/) · [![LMS CI](https://github.com/4ntik-work/life-management-system/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/4ntik-work/life-management-system/actions/workflows/ci.yml)

## Артефакти за лабораторними роботами

| ЛР | Тема | Артефакти | Посилання |
| --- | --- | --- | --- |
| 1 | Ідея та середовище | Опис продукту й команда | [Бриф](01-project-brief.docx), [бачення](02-vision-document.docx), [специфікація](03-specification-v0.1.docx), [команда](04-team.docx) |
| 2 | Вимоги | Специфікація вимог і 13 історій | [SRS](SRS.docx), [Issues](https://github.com/4ntik-work/life-management-system/issues?q=is%3Aissue) |
| 3 | Планування | Спринти, Kanban, діаграма Ганта | [План](project_plan.docx), [Projects](https://github.com/4ntik-work/life-management-system/projects) |
| 4 | BPMN | Перехід до наступної задачі | [Модель](diagrams/next-task.bpmn), [зображення](diagrams/next-task.png) |
| 5 | UML | Моделі майбутнього планувальника | [Варіанти використання](diagrams/use_case.png), [класи](diagrams/class.png), [послідовність](diagrams/sequence_next_task.png) |
| 6 | Git | Форма налаштування доби | [PR №14](https://github.com/4ntik-work/life-management-system/pull/14), [код](../src/) |
| 7 | Якість коду | Метрики й рефакторинг | [PR №15](https://github.com/4ntik-work/life-management-system/pull/15), [зміни](https://github.com/4ntik-work/life-management-system/pull/15/files) |
| 8 | Тестування | 17 сценаріїв у плані, 20 модульних тестів з урахуванням попередніх | [План](test_plan.docx), [тести](../tests/) |
| 9 | CI/CD | Автоматичне тестування і звіт | [Workflow](../.github/workflows/ci.yml), [Actions](https://github.com/4ntik-work/life-management-system/actions), [перевірка PR №16](https://github.com/4ntik-work/life-management-system/actions/runs/49935291360) |

## Ключові рішення проєкту

- Форма приймає чотири значення у форматі ГГ:ХХ в межах однієї доби. Якщо час не зростає, користувач бачить перше помилкове поле, а попередні налаштування залишаються у сховищі.
- Окремий модуль перевіряє час і працює зі сховищем. У тестах підміна сховища дозволяє перевірити помилки запису.
- У відкритому PR №15 максимальна цикломатична складність функції зменшилася з 8 до 5. Це результат окремої гілки.
- GitHub Actions запускає npm test для push до main і develop та PR до main. Поріг покриття рядків boundaries.js становить 60 %. Звіт test-results зберігається 7 днів. Автоматичне розгортання не налаштовано.

## Використання ШІ

| ЛР | Внесок ШІ |
| --- | --- |
| 1 | Claude допоміг сформулювати ідею та бачення продукту. |
| 2 | Claude допоміг описати вимоги, історії користувача й критерії прийняття. |
| 3 | Codex допоміг узгодити план робіт і дати спринтів. |
| 4 | Codex підготував BPMN-модель переходу між задачами. |
| 5 | Codex підготував UML-діаграми та їхній код PlantUML. |
| 6 | Codex допоміг реалізувати US-001 і перевірити форму. |
| 7 | Codex проаналізував складність коду та виокремив перевірку одного поля. |
| 8 | Codex підготував тести та перевірив їх на семи навмисних змінах тимчасової копії. |
| 9 | Codex підготував workflow, перевірив запуск для push і PR та зібрав портфоліо. |
