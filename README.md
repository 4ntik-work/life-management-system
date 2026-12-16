# Life Management System (LMS)

[![LMS CI](https://github.com/4ntik-work/life-management-system/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/4ntik-work/life-management-system/actions/workflows/ci.yml)

[Портфоліо проєкту](docs/PROJECT_PORTFOLIO.md)

LMS — вебпланувальник дня для телефона й ПК. Користувач задає порядок задач і їхню тривалість, а LMS рахує, що вміщається в залишок частини доби з урахуванням резерву на відпочинок, сама запускає наступну задачу й перераховує план після кожної зміни. Застосунок працює в браузері без встановлення, дані зберігаються локально.

## Структура репозиторію

- `docs/` — проєктна документація
- `src/` — вихідний код вебзастосунку

## Документи v0.1

- [Бриф проєкту](docs/01-project-brief.docx)
- [Проєктне бачення](docs/02-vision-document.docx)
- [Специфікація продукту v0.1](docs/03-specification-v0.1.docx)
- [Склад команди](docs/04-team.docx)

## Вимоги

- [Специфікація вимог (SRS)](docs/SRS.docx)
- User stories — у розділі [Issues](../../issues) з міткою `user-story`

## Моделі процесів

[US-007](../../issues/7) — перехід до наступної задачі після вибору статусу «Виконано» або «Не виконано» (FR-007–FR-009).

- [Діаграма BPMN 2.0 для редагування](docs/diagrams/next-task.bpmn)
- [Переглянути діаграму у форматі PNG](docs/diagrams/next-task.png)

## Architecture

LMS працює у браузері. Діаграми показують проєктну модель клієнтського застосунку та локального збереження даних.

| Діаграма | Зображення | Код PlantUML |
| --- | --- | --- |
| Варіанти використання (US-001–US-013) | [PNG](docs/diagrams/use_case.png) | [use_case.puml](docs/diagrams/use_case.puml) |
| Класи планувальника | [PNG](docs/diagrams/class.png) | [class.puml](docs/diagrams/class.puml) |
| Перехід до наступної задачі (US-007) | [PNG](docs/diagrams/sequence_next_task.png) | [sequence_next_task.puml](docs/diagrams/sequence_next_task.puml) |

## Запуск і перевірка

Відкрийте `index.html` у браузері, щоб налаштувати межі частин доби (US-001). Інші заплановані функції описано в [Issues](https://github.com/4ntik-work/life-management-system/issues).

Для тестів потрібен Node.js 22.16.0 та npm. Виконайте `npm ci` і `npm test` у корені репозиторію. LMS CI перевіряє push до main і develop та Pull Request до main. Мінімальне покриття рядків `src/boundaries.js` становить 60 %.
