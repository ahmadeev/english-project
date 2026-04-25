# План: Frontend-часть приложения аналитики разработки команд

**Дата создания:** 2026-04-21

## Обзор задачи
Нужно превратить текущий Vite/React-стартер в продуктовый frontend для системы аналитики разработки команд. Основание для плана: `helpers/references/project-summary.md`, `helpers/references/tech-spec.md` и зафиксированный API-контракт в `helpers/references/api.md`.

Текущий стек в проекте минимальный: `React 19 + TypeScript + Vite`, маршрутизации, data layer, chart system и прикладных UI-модулей пока нет. План должен соответствовать `helpers/references/FRONTEND.md`: проект развиваем как небольшой frontend-монолит на мягкой entity-based architecture, с явным API-слоем, строгой типизацией, `React Query` для server-state и `MSW` для моков.

Визуальное направление фиксируем заранее: **industrial editorial analytics**. Это плотный data-first интерфейс с сильной типографикой, выразительной сеткой, контрастными акцентами, заметными состояниями и без шаблонного "обычного SaaS"-вида.

## Шаги реализации

### 1. Зафиксировать информационную архитектуру и визуальный вектор
Сначала нужно утвердить каркас продукта: какие страницы есть, как пользователь перемещается между ними, какие глобальные состояния живут на уровне приложения, и какой визуальный язык будет использоваться во всех экранах.
**Файлы:** `plans/plan-razrabotki-frontend-chasti-prilozheniya-2026-04-21.md`, будущие `src/app/`, `src/pages/`, `src/shared/styles/`, `src/shared/ui/`
**Результат:** понятная карта экранов и единое дизайнерское направление для всего frontend.
**Риски:** позже может выясниться, что backend-контракты или access-scope требуют перестройки навигации.
**Чеклист:**
- [ ] Подтвердить состав MVP-страниц: `Dashboard`, `Teams`, `Team Details`
- [ ] Зафиксировать глобальные UX-состояния: `loading`, `empty`, `error`, `restricted`
- [ ] Описать layout-модель: sidebar/topbar, content area, filters rail, modal/drawer zones
- [ ] Зафиксировать визуальную концепцию, типографическую пару, палитру и базовые motion-принципы

### 2. Подготовить базовую frontend-архитектуру и структуру модулей
Нужно заменить стартовый шаблон на рабочую структуру проекта, но без лишней сложности. Архитектура должна следовать слоям из `FRONTEND.md`, без отдельного `widgets`-слоя и без преждевременных абстракций.
**Файлы:** будущие `src/app/`, `src/pages/`, `src/features/`, `src/entities/`, `src/shared/`, `src/mocks/`, текущие `src/App.tsx`, `src/main.tsx`
**Результат:** чистый каркас приложения с понятными зонами ответственности.
**Риски:** слишком раннее усложнение архитектуры или зависимость от лишних библиотек.
**Чеклист:**
- [ ] Утвердить минимальную модульную схему: `app/pages/features/entities/shared/mocks`
- [ ] Зафиксировать правила зависимостей между слоями: `app -> pages/features/entities/shared`, `pages -> features/entities/shared`, `features -> entities/shared`, `entities -> shared`
- [ ] Отказаться от отдельного `widgets`-слоя: экрановую композицию собирать через `pages`, `features`, `entities/*/ui`, `shared/ui`
- [ ] Спроектировать `AppRouter`, `AppLayout`, глобальные providers и error boundary без бизнес-логики конкретных сущностей в `app`

### 3. Собрать shell приложения и общую систему состояний
На этом этапе появляется реальный каркас интерфейса: навигация, роутинг, общие контейнеры, скелетоны и единые состояния для загрузки, пустых данных и ошибок.
**Файлы:** будущие `src/app/router/`, `src/app/layout/`, `src/pages/dashboard/`, `src/pages/teams/`, `src/pages/team-details/`, `src/shared/ui/state/`, `src/shared/ui/navigation/`
**Результат:** приложение открывается в продуктовой оболочке, а не в Vite-демо.
**Риски:** если сразу не унифицировать состояния, позже страницы будут расходиться по UX.
**Чеклист:**
- [ ] Реализовать маршруты между `Dashboard`, `Teams`, `Team Details`
- [ ] Добавить общий layout с desktop-first адаптацией и мобильным fallback
- [ ] Создать единые компоненты `PageLoader`, `EmptyState`, `ErrorState`, `RestrictedState`
- [ ] Подготовить основу для breadcrumbs, page headers и action slots, не перетаскивая в `pages` низкоуровневую UI-логику

### 4. Построить shared design system и зафиксировать правила стилизации
Нужно заранее создать повторно используемую визуальную основу: токены, типографику, сетку, базовые контролы, таблицы, карточки и формы. Это позволит выдержать единый стиль и избежать хаотичного CSS, а также сразу соблюсти правила `CSS Modules` и `BEM`.
**Файлы:** будущие `src/shared/styles/`, `src/shared/ui/`, `src/index.css`, возможные `src/shared/ui/button/`, `text-input/`, `select/`, `dialog/`, `card/`, `table/`, `field/`
**Результат:** стабильный набор UI-примитивов и design tokens для всего приложения.
**Риски:** без ранней стандартизации визуальные экраны быстро расползутся.
**Чеклист:**
- [ ] Вынести CSS variables в `shared/styles`: spacing, radius, shadow, font-size и при необходимости color, z-index, duration
- [ ] Подготовить базовые UI-примитивы в `shared/ui` с явным props API: `variant`, `size`, `disabled`, `loading`, `invalid`, при необходимости `tone`
- [ ] Зафиксировать состояния `hover`, `focus-visible`, `disabled`, `invalid`
- [ ] Использовать `CSS Modules` только в `shared/ui`, а для `pages`, `features`, `entities/*/ui` и layout-компонентов зафиксировать `BEM`
- [ ] Ограничить глобальные стили слоем reset/theme/tokens/base typography/shell и не уводить статическое оформление в inline styles

### 5. Спроектировать сущности, API-слой и React Query
Нужно заранее определить доменные сущности и для каждой сущности выстроить предсказуемый API-слой: `dto`, `mapper`, `service`, `queries`, `keys`. UI и страницы должны работать с domain model, а не с транспортными DTO.
**Файлы:** будущие `src/entities/analytics/`, `src/entities/team/`, `src/entities/member/`, `src/shared/api/`
**Результат:** типобезопасный data layer с явным разделением DTO, domain model и query-логики.
**Риски:** размытые контракты backend, слабая типизация и смешение HTTP/React/UI-логики.
**Чеклист:**
- [ ] Утвердить набор MVP-сущностей, например `analytics`, `team`, `member`
- [ ] Для каждой сущности создать `api/dto.ts`, `api/mapper.ts`, `api/service.ts`, `api/queries.ts`, `api/keys.ts` и `model/types.ts`
- [ ] Сохранить строгую типизацию во всех слоях: без `any`, без неявного ослабления контрактов и без DTO в UI
- [ ] Зафиксировать правило: DTO не попадают напрямую в `pages`, `features`, `entities/ui`, `shared/ui`
- [ ] Сосредоточить `React Query` hooks, query keys, invalidation и mutation-логику только в `queries.ts` и `keys.ts`

### 6. Подготовить Mock Service Worker и слой fake-server
Так как frontend должен работать как будто с настоящим backend, моки нужно строить системно, а не как разрозненные заглушки внутри компонентов.
**Файлы:** будущие `src/mocks/handlers/`, `src/mocks/server/`, `src/mocks/browser.ts`
**Результат:** frontend можно разрабатывать и проверять на реалистичных моках, не меняя UI-код.
**Риски:** расхождение моков с реальными контрактами API и размазывание серверной логики по обработчикам.
**Чеклист:**
- [ ] Создать структуру `src/mocks/handlers`, `src/mocks/server`, `src/mocks/browser.ts`
- [ ] Для каждой сущности с API добавить MSW-хэндлеры, близкие к реальным маршрутам и контрактам
- [ ] Вынести поведение fake-backend в отдельные fake-server объекты, а не в сами хэндлеры
- [ ] Смоделировать базовые серверные ограничения, включая ошибки и сценарий duplicate submission для report issue

### 7. Реализовать глобальную систему фильтрации и стратегию состояния
Фильтры являются сквозной функцией приложения, поэтому их нужно поднять на уровень app state и синхронизировать между страницами. При этом локальное состояние должно оставаться локальным, если им никто больше не пользуется.
**Файлы:** будущие `src/features/filters/`, `src/app/`, `src/shared/lib/date/`, `src/pages/dashboard/`, `src/pages/teams/`, `src/pages/team-details/`
**Результат:** изменение периода, команды или участника сразу обновляет UI и данные во всех нужных местах, без дублирования server-state.
**Риски:** рассинхрон фильтров между роутами, лишний подъем состояния, дублирование асинхронных данных в локальный state.
**Чеклист:**
- [ ] Спроектировать единый filter state: preset/custom range, team, member
- [ ] Определить формат query params или другого механизма сохранения фильтров в URL
- [ ] Поднимать в глобальный state только реально разделяемые фильтры, а локальные UI-состояния оставлять рядом с местом использования
- [ ] Не дублировать данные из `React Query` в локальный state без явной причины

### 8. Подготовить chart system для data-heavy интерфейса
Спецификация требует line/bar/distribution/heatmap и поддержку датасетов до ~10k точек. Chart layer нужно делать переиспользуемым, но без тяжелой визуальной UI-системы и без размывания ответственности между слоями.
**Файлы:** будущие `src/shared/ui/chart/`, `src/shared/ui/tooltip/`, `src/entities/analytics/ui/`, `src/shared/lib/`
**Результат:** единый набор графиков с одинаковым API, responsive-рендерингом и базовым интерактивом.
**Риски:** неподходящая библиотека, низкая производительность на больших наборах данных, несогласованный визуальный стиль графиков.
**Чеклист:**
- [ ] Выбрать подход к графикам с учетом 10k points и heatmap-сценария
- [ ] Сделать reusable chart-примитивы в `shared/ui/chart`, а доменно-привязанные визуализации держать в `entities/analytics/ui`
- [ ] Унифицировать tooltips, legends, axes, empty/error states
- [ ] Заложить API для post-MVP возможностей: zoom, pan, drill-down, chart/table toggle, не таща в проект тяжелую готовую UI-систему

### 9. Собрать Analytics Dashboard как главный обзорный экран
Dashboard должен стать стартовой точкой продукта: показывать KPI, временные ряды, распределения и активность коммитов, быстро реагируя на глобальные фильтры.
**Файлы:** будущие `src/pages/dashboard/`, `src/entities/analytics/ui/`, `src/entities/analytics/model/`, `src/shared/ui/chart/`
**Результат:** первый полноценный экран, который демонстрирует ценность продукта.
**Риски:** слишком перегруженная компоновка, неочевидные приоритеты метрик, слабая читаемость на узких экранах.
**Чеклист:**
- [ ] Реализовать KPI cards: total PR/MR, avg review time, avg PR size, commit frequency
- [ ] Подключить time-series, PR distribution и commit activity heatmap
- [ ] Обеспечить полное обновление dashboard при изменении глобальных фильтров
- [ ] Собирать страницу из `entities/*/ui`, `features` и `shared/ui`, не встраивая в `pages` транспортные DTO и query-логику
- [ ] Добавить связные loading/empty/error states на уровне страницы и ключевых визуальных блоков

### 10. Реализовать Teams Overview и Team Details
Страницы команд должны быть рассчитаны на объемные списки и быстрый переход к деталям. Здесь особенно важны сортировка, фильтрация, производительность таблицы и корректный drill-down от команды к участникам.
**Файлы:** будущие `src/pages/teams/`, `src/pages/team-details/`, `src/entities/team/`, `src/entities/member/`, `src/shared/ui/table/`
**Результат:** удобный обзор команд с переходом в детализацию по клику на строку.
**Риски:** тяжелый рендер таблицы, слабая навигация, потеря текущих фильтров при переходе.
**Чеклист:**
- [ ] Собрать таблицу с колонками: name/avatar, average velocity, completion rate, cycle time
- [ ] Добавить sorting, filtering и pagination либо virtualization
- [ ] Обеспечить row click → `Team Details`
- [ ] Отрисовать список участников с ключевыми метриками и сортировкой
- [ ] Синхронизировать локальную детализацию с глобальным time range
- [ ] Строить табличные и карточные блоки через `entities/*/ui` и `shared/ui`, а не через одноразовые page-level реализации
- [ ] Подготовить экспорт текущего вида teams table как post-MVP расширение

### 11. Реализовать flow репорта проблемы и post-MVP расширения
`Report Issue` — это полноценный пользовательский сценарий, поэтому его нужно строить как feature-модуль. После MVP в тот же архитектурный каркас должны встраиваться export flows, performance mode и access-scope без ломки слоев.
**Файлы:** будущие `src/features/report-issue/`, `src/features/export-data/`, `src/features/performance-mode/`, `src/features/access-scope/`, `src/shared/ui/dialog/`, `src/shared/ui/select/`, `src/shared/ui/field/`
**Результат:** frontend покрывает вторичный функционал из спецификации и готов к интеграции с реальными данными.
**Риски:** разрастание объема работ, зависимость от backend и auth, компромиссы между красивым UI и скоростью рендера.
**Чеклист:**
- [ ] Добавить `Report Issue` в member context как feature-модуль, а не как page-level форму
- [ ] Собрать modal/drawer на базе собственных UI-компонентов или headless-поведения с member selector, category, description, anonymous note и confirm/error states
- [ ] Реализовать `Report Issue` через отдельные query/mutation hooks и последовательную обработку ошибок
- [ ] Реализовать `Export to JSON` flow с async state и download history
- [ ] Добавить CSV export для текущего вида teams table
- [ ] Подготовить `Performance Mode` с упрощением тяжелых виджетов
- [ ] Добавить role-aware/restricted states и optional theme extension
- [ ] Провести финальный accessibility и responsive pass по ключевым экранам

## Зафиксированные решения
- [x] API сначала проектируется и хранится в `helpers/references/api.md`
- [x] Маршруты MSW должны соответствовать зафиксированному API-контракту
- [x] В MVP нет реальной авторизации, только role-aware заглушки и preview current role
- [x] Базовое окно аналитики в UI — одна неделя одновременно
