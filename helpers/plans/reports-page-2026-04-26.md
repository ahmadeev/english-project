# План: Reports page

**Дата создания:** 2026-04-26

## Обзор задачи

Добавить страницу `Reports` для просмотра отправленных issue reports. Страница должна быть доступна из sidebar на одном уровне с `Dashboard` и `Teams`, показывать табличный список репортов, поддерживать фильтры, поиск, сортировку по дате, пагинацию для больших списков и открывать полностью opaque modal с деталями выбранного репорта.

Основной технический принцип: оформить reports как отдельную entity с API-слоем, DTO/domain mapping, React Query hooks и MSW fake-server поведением. Это согласуется с текущей структурой `app / pages / features / entities / shared / mocks` и не размазывает mock-данные по UI.

## Шаги реализации

### 1. Зафиксировать API contract для Reports

**Описание:** Расширить `helpers/references/api.md` разделом Reports, чтобы форма данных и маршруты были источником правды до изменения frontend-кода. Предлагаемый endpoint: `GET /api/issues/reports`.

**Файлы:** `helpers/references/api.md`

**Детали контракта:**
- Query: `teamId`, `status`, `from`, `to`, `search`, `sortBy=sentAt`, `sortOrder=desc`, `page`, `pageSize`.
- Response: `items`, `page`, `page_size`, `total`.
- Item: `id`, `member`, `team`, `category`, `description`, `anonymous`, `status`, `sent_at`, опционально `viewed_at`.
- Status: `delivered | viewed | ignored`.

**Результат:** Reports получает стабильный API-формат, совместимый с MSW и будущим backend.

**Риски:** Нужно аккуратно не сломать уже существующий `POST /api/issues/reports`; новый список должен использовать тот же смысл report entity.

**Саммари шага:** Документирован контракт списка отправленных репортов.

### 2. Добавить entity `report`

**Описание:** Создать доменную модель Reports по правилам проекта: DTO отдельно, domain-типы отдельно, mapping отдельно, service/query hooks отдельно.

**Файлы:**
- `src/entities/report/model/types.ts`
- `src/entities/report/api/dto.ts`
- `src/entities/report/api/mapper.ts`
- `src/entities/report/api/service.ts`
- `src/entities/report/api/queries.ts`
- `src/entities/report/api/keys.ts`
- `src/entities/report/lib/formatters.ts`

**Результат:** UI работает с domain-моделью `ReportListItem`, а DTO не попадает напрямую в page/entity UI.

**Риски:** Нельзя использовать `any`/слабые generic-типы; фильтры и sort field должны быть строго типизированы.

**Саммари шага:** Создан типобезопасный слой данных Reports.

### 3. Расширить MSW fake backend

**Описание:** Добавить хранение и выдачу отправленных reports в `fakeDatabase`. Существующий `createIssueReport` должен не только возвращать confirmation, но и добавлять запись, которую потом увидит Reports page.

**Файлы:**
- `src/mocks/server/fakeDatabase.ts`
- `src/mocks/handlers/reports.ts`
- `src/mocks/handlers/index.ts`

**Результат:** `GET /api/issues/reports` возвращает seed reports и новые записи после отправки через Report Issue flow.

**Риски:** Нужно сохранить duplicate-check текущего report flow и не расширять handler-логику тем, что должно жить в fakeDatabase.

**Саммари шага:** Mock backend показывает реальные отправленные reports в рамках текущей dev-сессии.

### 4. Добавить страницу и навигацию

**Описание:** Создать `ReportsPage`, подключить route `/reports`, добавить пункт sidebar и copy для header в layout.

**Файлы:**
- `src/pages/reports/ReportsPage.tsx`
- `src/pages/reports/ReportsPage.css`
- `src/app/router/AppRouter.tsx`
- `src/app/router/navigation.ts`
- `src/app/layout/AppLayout.tsx`

**Результат:** В sidebar появляется `Reports`, переход открывает новую страницу без изменения существующих маршрутов.

**Риски:** `AppLayout.getPageCopy` сейчас имеет fallback на Dashboard, поэтому для `/reports` нужно явно добавить отдельную ветку.

**Саммари шага:** Reports доступен как полноценная route-level страница.

### 5. Реализовать Reports table в стиле Teams table

**Описание:** Добавить entity UI-компонент таблицы Reports. Колонки: member, team, category, sent date, status. Row click открывает modal details.

**Файлы:**
- `src/entities/report/ui/ReportsTable.tsx`
- `src/entities/report/ui/ReportsTable.css`
- возможно `src/shared/ui/Table/Table.tsx` только если текущий primitive не хватает без нарушения существующего API

**Правила UI:**
- Кликабельным заголовком сделать только дату, потому что сортировка требуется только по дате.
- Остальные заголовки вывести обычным текстом по паттерну `TeamsTable`.
- Default sort: `sentAt desc`.
- Status отображать через badge/текст в едином визуальном стиле.

**Результат:** Таблица Reports визуально согласована с Teams table и не делает несортируемые заголовки интерактивными.

**Риски:** Не стоит обобщать TeamsTable и ReportsTable преждевременно; повторение небольшого паттерна допустимо, пока нет третьей таблицы с одинаковым API.

**Саммари шага:** Отрисован список reports с корректной интерактивностью заголовков.

### 6. Реализовать фильтры, поиск и пагинацию

**Описание:** На странице собрать query filters: team, status, date range, search by member name, page. Для даты использовать глобальный time range из `GlobalFiltersBar`, потому что он уже находится в shell и синхронизирован для аналитических страниц.

**Файлы:**
- `src/pages/reports/ReportsPage.tsx`
- `src/pages/reports/ReportsPage.css`
- `src/entities/report/model/types.ts`
- `src/entities/report/api/service.ts`

**UI-решения:**
- Team filter: `useTeamOptionsQuery`.
- Status filter: local select `all | delivered | viewed | ignored`.
- Search: `TextInput` + `useDeferredValue`, сброс page на 1 при изменении.
- Pagination: показывать, когда `total > pageSize`; `pageSize` выбрать 25 или 50, с учетом требования про >50 записей.

**Результат:** Пользователь может сузить reports по команде, статусу, дате и имени member.

**Риски:** Нужно согласовать локальный team filter с глобальным `teamId`: либо Reports использует глобальный team filter, либо отдельный локальный control. Чтобы не дублировать поведение, предпочтительно опираться на глобальный `teamId` и добавить локально только status/search.

**Саммари шага:** Reports получает рабочие фильтры, поиск и pagination flow.

### 7. Добавить modal деталей report

**Описание:** По клику на строку открывать modal с деталями: member, team, category, status, sent date, anonymity, description и технический id. Использовать существующий `Dialog`, но при необходимости точечно поправить primitive так, чтобы header был фиксированным, panel полностью opaque, а скролл был только внутри modal content.

**Файлы:**
- `src/entities/report/ui/ReportDetailsDialog.tsx`
- `src/entities/report/ui/ReportDetailsDialog.css`
- `src/shared/ui/Dialog/Dialog.tsx`
- `src/shared/ui/Dialog/Dialog.module.css`

**Результат:** Детали report доступны без перехода со страницы; close button стабильно находится сверху справа.

**Риски:** Изменения `Dialog` затрагивают settings modal и report issue dialog, поэтому правки должны быть минимальными и проверены на обратную совместимость по props.

**Саммари шага:** Row click открывает устойчивую modal с внутренним скроллом.

### 8. Обработать loading, error и empty states

**Описание:** Добавить состояния загрузки и ошибок по текущему паттерну `PageState`. Empty state не должен быть пустым: показать “No reports yet” и hint.

**Файлы:**
- `src/pages/reports/ReportsPage.tsx`
- возможно `src/shared/ui/PageState/PageState.tsx` только если нужен CTA/hint без ломки текущего API

**Результат:** Для отсутствия данных отображается понятное состояние: “No reports yet” + подсказка вроде “Reports sent from member details will appear here.”

**Риски:** Если `PageState` не поддерживает CTA, не расширять его чрезмерно; для этой страницы можно сделать локальный empty-блок.

**Саммари шага:** Все async/empty состояния выглядят завершенно.

### 9. Проверить layout constraints без запуска кода

**Описание:** Так как по текущим правилам проекта не запускаем код, тесты и build, выполнить статическую проверку затронутых файлов: импорты, типы, route paths, class names, query keys, соответствие API contract.

**Файлы:** все измененные файлы шага 1-8

**Результат:** Изменения готовы к пользовательской runtime-проверке.

**Риски:** Без запуска остаются непроверенными MSW interception, responsive layout, scroll lock и TypeScript build.

**Саммари шага:** Проведена ручная статическая сверка, runtime-проверка передана пользователю.

## Открытые вопросы

- Нужен ли отдельный локальный date filter на Reports или достаточно глобального `GlobalFiltersBar`, который уже есть в shell?
- Должна ли Reports page показывать только reports текущего access scope или все reports для роли `engineering_manager`? Предпочтение: использовать тот же viewer scope, что Teams.
- Нужно ли обновлять статус report с `delivered` на `viewed` при открытии details modal, или статус только отображается? В текущем плане статус только отображается.
