# Frontend Project Summary

## Overview

- Project: engineering team analytics frontend
- Current date of summary refresh: 2026-04-22
- Stack:
  - React 19
  - TypeScript
  - Vite
  - React Query
  - MSW
- Product shape:
  - dashboard with engineering metrics
  - teams portfolio view
  - team detail view
  - issue reporting flow
  - JSON export
  - CSV export trigger
  - role preview
  - performance mode

This is currently a frontend-first MVP with a mocked backend in browser dev mode.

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

## Current State

- The app is structured as `app / pages / features / entities / shared / mocks`.
- Mock API is implemented through MSW and a fake in-memory backend.
- Browser mocks start by default in both dev and production builds.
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
- Custom time range state was specifically fixed so `custom` no longer falls back to preset state in the filter context.

## Main Screens And Flows

- Dashboard:
  - KPI cards
  - activity timeline
  - PR size distribution
  - commit heatmap
  - JSON export panel
- Teams:
  - searchable table
  - sortable metrics
  - CSV export trigger
  - pagination
- Team details:
  - team spotlight
  - sortable member list
  - issue reporting dialog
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
- Settings modal:
  - `src/features/system-settings/ui/SystemSettingsDialog.tsx`
- Dashboard:
  - `src/pages/dashboard/DashboardPage.tsx`
- Teams:
  - `src/pages/teams/TeamsPage.tsx`
  - `src/entities/team/ui/TeamsTable.tsx`
- Team details:
  - `src/pages/team-details/TeamDetailsPage.tsx`
  - `src/entities/member/ui/MemberMetricsList.tsx`
  - `src/features/report-issue/ui/ReportIssueDialog.tsx`
- Shared UI primitives with recent behavioral risk:
  - `src/shared/ui/Dialog/Dialog.tsx`
  - `src/shared/ui/Select/Select.tsx`
  - `src/shared/ui/chart/*`
- Mock layer:
  - `src/mocks/browser.ts`
  - `src/mocks/handlers/index.ts`
  - `src/mocks/server/fakeDatabase.ts`
  - `public/mockServiceWorker.js`

## Accepted Product Decisions

- API was designed before continuing frontend implementation.
- Frontend must behave as if a real backend already exists.
- Real authentication is out of scope for MVP.
- Role-aware access is preview-only and is driven by stubbed viewer context.
- Default visible analytical window is one week.
- Settings and MVP notes were intentionally moved out of the main workspace into a modal to keep the primary UI focused.

## Accepted Technical Decisions

- Architecture follows a soft entity-based frontend monolith.
- API logic is split into:
  - `dto.ts`
  - `mapper.ts`
  - `service.ts`
  - `queries.ts`
  - `keys.ts`
- MSW routes mirror the documented API contract.
- React Query is the async state layer.
- Shared primitives are custom-built instead of using a heavy UI framework.
- Charts are still custom lightweight components, not a third-party chart library.
- Select is a custom contained dropdown, not a native browser select.

## Tradeoffs And Compromises

- Custom charts:
  - pro: no extra dependency, lightweight visuals, design control
  - con: more maintenance, higher risk of sizing/overflow bugs
- Custom select/dialog:
  - pro: consistent styling and composition control
  - con: behavior and accessibility surface is larger than with native/headless solutions
- Mock-first workflow:
  - pro: frontend can move independently of backend
  - con: browser/runtime integration issues may stay hidden until verified manually
- MVP notes and system controls live in a modal:
  - pro: cleaner main UI
  - con: one extra step for access to secondary controls

## What Was Recently Fixed

- MSW browser worker bootstrapping and worker file presence
- MSW startup enabled outside dev-only mode for production-hosted frontend builds
- floating contained sidebar instead of stretched full-height column
- settings moved from main layout into a sidebar-triggered modal
- modal background made fully opaque while keeping dim backdrop
- page scroll lock while modal is open
- custom select trigger/panel visual consistency
- border radius normalization across controls/cards
- tighter page composition and reduced stretched blocks
- chart clipping and container bounds improvements
- custom range state flow in global filters
- explicit sort affordance for clickable table headers

## Known Risks And Unverified Areas

- Code was not run.
- Build was not run.
- Lint was not run.
- Tests were not run.
- Browser behavior after the latest UI passes is not verified.

Areas that most likely need runtime verification first:

- MSW registration in browser dev mode
- settings modal open/close flow
- body scroll locking/unlocking on modal open/close
- custom select behavior:
  - mouse interaction
  - keyboard interaction
  - dropdown positioning
- custom time range on dashboard:
  - URL sync
  - refetch
  - screen refresh consistency
- responsive chart rendering on:
  - 1920x1080
  - tablet widths
  - narrow mobile widths

## Improvement Proposals

- Replace custom chart implementations with a stable chart library only if current custom charts keep generating layout bugs.
  - likely candidates: Recharts or ECharts
- Add interaction-level tests for:
  - modal open/close
  - scroll lock
  - select dropdown behavior
  - custom time range
  - sorting
- Add a small accessibility pass:
  - focus management inside modal
  - keyboard navigation for custom select
  - ARIA review for sortable headers
- Extract system settings into a dedicated feature entrypoint if the modal grows further.
- Consider reducing custom UI surface if maintenance cost keeps rising.
- Remove obsolete starter leftovers if any remain after runtime verification.

## Practical Starting Point For A New Chat

Use these files first:

1. `helpers/output/summary.md`
2. `helpers/references/api.md`
3. `src/app/layout/AppLayout.tsx`
4. `src/features/filters/model/GlobalFiltersContext.tsx`
5. `src/shared/ui/Dialog/Dialog.tsx`
6. `src/shared/ui/Select/Select.tsx`

Recommended first actions in the next chat:

1. Verify the app in browser without changing product decisions.
2. Run typecheck, build, and lint.
3. Check MSW startup and request interception.
4. Verify the main user flows:
   - dashboard filters
   - custom range
   - teams sorting
   - settings modal
   - report issue dialog
   - export flows
5. Only after verification, fix any runtime, strict TypeScript, or layout regressions discovered.

## Suggested Prompt For The Next Chat

Use `helpers/output/summary.md` and `helpers/references/api.md` as the source of truth.
Do not change product decisions yet.

First:

1. verify runtime behavior
2. run typecheck/build/lint
3. confirm MSW works in browser
4. inspect custom select/dialog/chart behavior
5. fix only the verified regressions
