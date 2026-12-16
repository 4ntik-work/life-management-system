# Life Management System (LMS)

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

## Перевірка змін

Перед злиттям перегляньте результат `Node.js tests` у вкладці Checks.
