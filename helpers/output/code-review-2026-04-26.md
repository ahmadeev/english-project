# Code Review - 2026-04-26

## Scope

- Reviewed the React/Vite frontend statically.
- Ran the allowed command: `npm run check`.
- Did not run the app, build, lint, tests, browser, or dependency install.

## Check Result

`npm run check` failed:

```text
src/features/filters/model/GlobalFiltersContext.tsx(12,7): error TS2345
src/mocks/server/fakeDatabase.ts(308,5): error TS2322
```

## Findings

### High - TypeScript check is currently red

Files:
- `src/features/filters/model/GlobalFiltersContext.tsx`
- `src/mocks/server/fakeDatabase.ts`

`GlobalFiltersContext` passes `searchParams.get('timePreset')` directly into `resolveTimeRange`, but the function expects `TimePreset | null`, not arbitrary `string | null`.

`fakeDatabase.getViewerContext` returns `scope.restrictedActions`, but `getViewerScope` infers a broad `string[]`, not `RestrictedActionDto[]`.

Impact:
- CI/typecheck fails.
- Future refactors around filters and viewer permissions are less safe.

Suggested fix:
- Add a small `isTimePreset` / `getTimePreset` guard before calling `resolveTimeRange`.
- Type `getViewerScope` return shape or the `restrictedActions` arrays explicitly.

### Medium - Team details can render an empty member area without an empty state

File:
- `src/pages/team-details/TeamDetailsPage.tsx`

The page guards only against missing `membersQuery.data`, not `membersQuery.data.items.length === 0`. If the global member filter points to a member that produces no items for the current team/scope, `MemberMetricsList` receives an empty array and the content area becomes visually blank.

Impact:
- User gets no explanation for an active filter that yields no members.
- Layout does not break technically, but the state is ambiguous.

Suggested fix:
- Render `PageState` or a compact in-page empty state when `membersQuery.data.items.length === 0`.

### Medium - Search URL sync can ignore browser navigation while debounce is pending

Files:
- `src/pages/teams/TeamsPage.tsx`
- `src/pages/reports/ReportsPage.tsx`

Both pages avoid overwriting local input while `search !== debouncedSearch`. This protects typing, but it also means a browser back/forward URL change during the debounce window can be ignored by the input state.

Impact:
- URL and visible input can temporarily diverge.
- Back/forward behavior is harder to reason about.

Suggested fix:
- Track whether the URL change originated locally, or store the last written search param and only suppress local echo updates.

### Medium - CSV export does not respect the team filter

Files:
- `src/features/export-data/api/service.ts`
- `src/mocks/handlers/teams.ts`
- `src/mocks/server/fakeDatabase.ts`

`exportTeamsCsv` sends `timePreset`, `from`, `to`, `search`, `sortBy`, and `sortOrder`, but not `teamId`. The mock handler also ignores request query params entirely and returns a static file response.

Impact:
- The Teams table can be filtered to one team while CSV export still represents an unspecified broader scope.
- This conflicts with the product requirement to export the current Teams table view.

Suggested fix:
- Include `teamId` in the CSV export query.
- Pass search params from the MSW handler into fake DB export logic, or at least encode the selected scope in the returned file metadata.

### Low - Reports `memberId` query support is implemented but not documented in the API reference

Files:
- `src/entities/report/model/types.ts`
- `src/entities/report/api/service.ts`
- `src/mocks/server/fakeDatabase.ts`
- `helpers/references/api.md`

Reports now support `memberId` filtering, but `helpers/references/api.md` is the API source of truth and does not list this query parameter. The reference directory is read-only by project rules, so this should be resolved through the normal documentation process.

Impact:
- Contract drift between implementation and documented API.

Suggested fix:
- Update the API contract through the approved path to include `memberId` for `GET /api/issues/reports`.

### Low - Custom select and dialog still need an accessibility pass

Files:
- `src/shared/ui/Select/Select.tsx`
- `src/shared/ui/Dialog/Dialog.tsx`

The custom `Select` has mouse support and basic roles, but no Arrow/Home/End typeahead behavior. `Dialog` handles Escape and scroll lock, but does not trap focus or restore focus to the opener.

Impact:
- Keyboard and screen-reader behavior is below the expected bar for reusable UI primitives.

Suggested fix:
- Either add focused keyboard/focus-management behavior to these primitives, or replace behavioral internals with a small headless primitive while preserving the local visual layer.

## Suggested Priority

1. Fix the two `npm run check` errors.
2. Add Team details empty state for empty member lists.
3. Tighten search URL sync so typing and browser navigation both remain stable.
4. Make CSV export respect team scope.
5. Schedule accessibility pass for Select/Dialog.
