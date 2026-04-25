# Frontend Project Summary

## Overview

- Project: engineering team analytics frontend
- Current date of summary refresh: 2026-04-26
- Stack:
  - React 19
  - TypeScript
  - Vite
  - React Query
  - MSW
  - Recharts was added to `package.json` for dashboard charts
- Product shape:
  - dashboard with engineering metrics and Recharts visualizations
  - teams portfolio view
  - team detail view
  - reports page
  - issue reporting flow
  - JSON export
  - CSV export trigger
  - role preview
  - performance mode

This is still a frontend-first MVP with a mocked backend in browser dev mode.

## Source Of Truth

- Main project rules:
  - `AGENTS.md`
  - `helpers/references/FRONTEND.md`
- Product/context references:
  - `helpers/references/project-summary.md`
  - `helpers/references/tech-spec.md`
  - `helpers/references/api.md`
- API contract source of truth:
  - `helpers/references/api.md`

Important constraint from the current work session:
- `npm run check` was run on 2026-04-26 and currently fails with two TypeScript errors.
- Build, lint, tests, app runtime, browser checks, dependency install and git commands were not run.
- `helpers/references/` was not edited because project instructions mark it read-only.

## Current State

- The app is structured as `app / pages / features / entities / shared / mocks`.
- Mock API is implemented through MSW and a fake in-memory backend.
- Browser mocks start in dev by default.
- To disable mocks explicitly:
  - `VITE_USE_MSW=false`
- Main shell is implemented as:
  - floating sidebar panel
  - main content area
  - sidebar-triggered settings modal
- Global filters drive the main analytics pages:
  - time range
  - team
  - member
- Global filter URL sync was changed to preserve local page query params instead of rebuilding the full query string from scratch.
- Local table/report state now also syncs with URL query params.

## Main Screens And Flows

- Dashboard:
  - KPI cards with stronger metric typography and inline secondary units
  - Recharts activity timeline
  - activity timeline now shows period summary instead of a duplicated daily ledger
  - Recharts PR size distribution
  - Recharts commit heatmap
  - JSON export panel
- Teams:
  - searchable table
  - explicit debounce for search
  - URL-synced `search`, `sort`, `order`, `page`
  - CSV export trigger
  - pagination
  - empty state under controls: `No results found`
- Team details:
  - team spotlight
  - sortable member list
  - URL-synced member sort/order
  - issue reporting dialog
  - member avatar sizing fixed against horizontal compression
- Reports:
  - new `/reports` page and sidebar item
  - table of submitted reports
  - filters always visible and sticky above content
  - global `memberId` filtering is wired into report list queries
  - URL-synced `search`, `memberId`, multi-status `status=delivered,viewed`, `sort`, `order`, `page`
  - row click opens details modal
  - empty state stays below filters
- System settings modal:
  - performance mode
  - role preview
  - MVP notes

## Important Files

- App bootstrap:
  - `src/main.tsx`
  - `src/app/App.tsx`
  - `src/app/providers/AppProviders.tsx`
- Shell/layout:
  - `src/app/layout/AppLayout.tsx`
  - `src/app/layout/AppLayout.css`
- Routing:
  - `src/app/router/AppRouter.tsx`
  - `src/app/router/navigation.ts`
- Global filters:
  - `src/features/filters/model/GlobalFiltersContext.tsx`
  - `src/features/filters/ui/GlobalFiltersBar.tsx`
- Dashboard:
  - `src/pages/dashboard/DashboardPage.tsx`
  - `src/entities/analytics/ui/AnalyticsKpiGrid.tsx`
  - `src/shared/ui/chart/LineChart.tsx`
  - `src/shared/ui/chart/BarChart.tsx`
  - `src/shared/ui/chart/HeatmapChart.tsx`
- Teams:
  - `src/pages/teams/TeamsPage.tsx`
  - `src/entities/team/ui/TeamsTable.tsx`
- Team details:
  - `src/pages/team-details/TeamDetailsPage.tsx`
  - `src/entities/member/ui/MemberMetricsList.tsx`
  - `src/features/report-issue/ui/ReportIssueDialog.tsx`
- Reports:
  - `src/pages/reports/ReportsPage.tsx`
  - `src/entities/report/model/types.ts`
  - `src/entities/report/api/*`
  - `src/entities/report/ui/ReportsTable.tsx`
  - `src/entities/report/ui/ReportDetailsDialog.tsx`
- Shared UI/helpers:
  - `src/shared/ui/Dialog/Dialog.tsx`
  - `src/shared/ui/Select/Select.tsx`
  - `src/shared/ui/SortIcon/SortIcon.tsx`
  - `src/shared/lib/useDebouncedValue.ts`
- Mock layer:
  - `src/mocks/browser.ts`
  - `src/mocks/handlers/index.ts`
  - `src/mocks/handlers/reports.ts`
  - `src/mocks/server/fakeDatabase.ts`
  - `public/mockServiceWorker.js`

## Accepted Product Decisions

- API was designed before continuing frontend implementation.
- Frontend must behave as if a real backend already exists.
- Real authentication is out of scope for MVP.
- Role-aware access is preview-only and is driven by stubbed viewer context.
- Default visible analytical window is one week.
- Settings and MVP notes live in a modal to keep the primary UI focused.
- Reports visibility:
  - `team_member` sees reports they submitted.
  - `team_lead` sees reports for members of accessible teams.
  - `engineering_manager` sees all reports.
- Report status model keeps `delivered | viewed | ignored`, but current UI does not mutate status on modal open; newly submitted reports are `delivered`.
- Reports date/team filtering uses the existing global filter bar; no separate local date filter was added.

## Accepted Technical Decisions

- Architecture follows a soft entity-based frontend monolith.
- API logic is split into:
  - `dto.ts`
  - `mapper.ts`
  - `service.ts`
  - `queries.ts`
  - `keys.ts`
- Reports were added as a new `entities/report` entity with DTO/domain mapping and React Query hooks.
- MSW routes mirror the frontend API behavior, but `helpers/references/api.md` was not updated due to read-only project rules.
- React Query is the async state layer.
- Recharts replaced custom chart internals, while wrapper component names were preserved.
- Shared primitives remain custom-built instead of adopting a heavy UI framework.
- Select is a custom contained dropdown, not a native browser select.
- Sort indicators now use a shared CSS icon component rather than text glyphs.

## Tradeoffs And Compromises

- Recharts dependency:
  - pro: more stable chart layout and axes than custom SVG/CSS
  - con: dependency install and full `package-lock.json` resolution still need to be done by the user
- Custom select/dialog:
  - pro: consistent styling and composition control
  - con: behavior and accessibility surface is larger than with native/headless solutions
- Mock-first workflow:
  - pro: frontend can move independently of backend
  - con: browser/runtime integration issues may stay hidden until verified manually
- URL state:
  - pro: filters, sorting and pagination can be shared/bookmarked
  - con: several effects now coordinate global and page-level query params and need runtime verification

## What Was Recently Fixed

- Added Reports page:
  - route `/reports`
  - sidebar navigation item
  - reports table
  - details modal
  - status/search filters
  - pagination
  - MSW handler and fake database list
- Existing report issue flow now adds submitted reports into fake database list.
- Report queries are invalidated after report submission.
- Modal layout:
  - opaque panel remains
  - header/close area separated from scrollable body
  - outer page scroll remains locked while modal is open
- Dashboard metric cards:
  - values split into main number and inline unit
  - stronger number typography
  - less prominent secondary text
  - fixed rhythm and reduced random wrapping
- Dashboard charts:
  - custom internals replaced with Recharts wrappers
  - 30-day activity axis shows reduced tick density
  - X-axis labels use date format like `Apr 15`
  - axis label wrapping is explicitly discouraged by CSS
  - activity details below the graph summarize the selected period instead of duplicating daily PR/merge values
  - PR size distribution and commit heatmap now use the selected time filter in mock data
  - commit heatmap tooltip was replaced with a single custom tooltip row
- Global filters:
  - member filter is hidden on Teams overview because team search by member is out of scope
  - member filter remains active for Dashboard, Team details and Reports
- Reports:
  - global `memberId` filter is passed through report API and fake database filtering
  - active report filters now produce `No results found` instead of the generic empty state
- Tables:
  - shared `SortIcon` added
  - inactive/asc/desc sort states supported
  - old text indicators like `^`, `v`, `<>` removed
- Teams Portfolio search:
  - controls always render
  - no early return hides search
  - explicit 400 ms debounce
  - empty state says `No results found`
- Reports filters:
  - controls always render
  - empty/loading/error/table render below filters
  - filters are sticky
- URL state:
  - Teams: `search`, `sort`, `order`, `page`
  - Reports: `search`, `status`, `sort`, `order`, `page`
  - Team details: member `sort`, `order`
  - Global filters now preserve page-specific params
- Avatars:
  - member/team/report avatar containers fixed to square aspect ratio
  - horizontal shrinking prevented
  - adjacent long names use ellipsis
- Helper structure:
  - created `helpers/plans/` and `helpers/memory/`
  - moved old root `plans/` artifact into `helpers/plans/`
  - updated `.gitignore` for helper dirs

## Known Risks And Unverified Areas

- `npm run check` currently fails:
  - `src/features/filters/model/GlobalFiltersContext.tsx(12,7)` passes `string | null` where `TimePreset | null` is required.
  - `src/mocks/server/fakeDatabase.ts(308,5)` returns broad `string[]` restricted actions where `RestrictedActionDto[]` is required.
- Build was not run.
- Lint was not run.
- Tests were not run.
- Dependency install was not run after adding Recharts.
- `package-lock.json` was only minimally updated at the root dependency entry; full lockfile resolution is still required.
- Browser behavior after the latest UI passes is not verified.
- `git status` could not be checked earlier because `git` was not available in the current shell environment.
- Code review artifact:
  - `helpers/output/code-review-2026-04-26.md`

Areas that most likely need runtime verification first:

- Install dependency:
  - `npm install`
  - verify `package-lock.json` resolves Recharts fully
- Typecheck/build/lint:
  - `npm run check`
  - `npm run build`
  - `npm run lint`
- MSW registration in browser dev mode.
- Reports route:
  - `/reports`
  - role-based report visibility
  - report issue submission then reports list update
  - multi-status URL param parsing: `status=delivered,viewed`
- URL-state behavior:
  - browser refresh initializes controls from query params
  - browser back/forward updates UI
  - global filters do not delete local params
  - local page changes do not delete global params
  - search input URL sync during the debounce window needs focused browser verification
- Search behavior:
  - Teams search focus remains stable
  - Reports search focus remains stable
  - debounce feels correct
- Sticky controls:
  - Teams controls
  - Reports controls
  - mobile widths
- Recharts visuals:
  - activity timeline at 7 and 30 days
  - X-axis labels do not overlap or wrap
  - chart rendering inside current card sizes
  - performance mode heatmap slice still renders meaningfully
- Dialog behavior:
  - settings modal
  - report issue dialog
  - report details dialog
  - scroll lock and internal modal scroll
- Custom select behavior:
  - mouse interaction
  - keyboard interaction
  - dropdown positioning
- Teams CSV export should be checked against active team scope; static review found it does not pass `teamId`.
- Team details should be checked with a member filter that yields no rows; static review found no dedicated empty state.

## Improvement Proposals

- After runtime verification, consider normalizing URL-state helpers if more pages gain local filters.
- Add interaction-level tests for:
  - modal open/close
  - scroll lock
  - select dropdown behavior
  - custom time range
  - table sorting
  - URL param initialization
  - debounced search
- Add a small accessibility pass:
  - focus management inside modal
  - keyboard navigation for custom select
  - ARIA review for sortable headers and checkbox filters
- Consider extracting repeated table control patterns only if another table adopts the same URL-state shape.
- Remove obsolete custom chart CSS leftovers only after Recharts implementation is verified.

## Practical Starting Point For A New Chat

Use these files first:

1. `helpers/output/summary.md`
2. `helpers/references/api.md`
3. `src/features/filters/model/GlobalFiltersContext.tsx`
4. `src/pages/teams/TeamsPage.tsx`
5. `src/pages/reports/ReportsPage.tsx`
6. `src/pages/team-details/TeamDetailsPage.tsx`
7. `src/shared/ui/chart/LineChart.tsx`
8. `src/mocks/server/fakeDatabase.ts`

Recommended first actions in the next chat:

1. Install dependencies so Recharts is actually present in `node_modules`.
2. Run typecheck/build/lint.
3. Verify runtime behavior in browser.
4. Confirm MSW works and reports endpoint is intercepted.
5. Verify the main user flows:
   - dashboard filters
   - custom range
   - dashboard charts at 7 and 30 days
   - teams search/sorting/pagination URL state
   - reports filters/sorting/pagination URL state
   - team details member sort URL state
   - settings modal
   - report issue dialog
   - report details dialog
   - export flows
6. Fix only verified regressions after the checks.

## Suggested Prompt For The Next Chat

Use `helpers/output/summary.md` and `helpers/references/api.md` as the source of truth.
Do not change product decisions yet.

First:

1. install dependencies
2. run typecheck/build/lint
3. verify runtime behavior
4. confirm MSW works in browser
5. inspect Recharts dashboard behavior, URL-state filters, custom select/dialog behavior
6. fix only verified regressions
