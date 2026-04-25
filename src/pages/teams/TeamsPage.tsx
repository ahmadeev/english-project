import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTeamsQuery } from '../../entities/team/api/queries.ts'
import type { SortOrder, TeamSortField } from '../../entities/team/model/types.ts'
import { TeamsTable } from '../../entities/team/ui/TeamsTable.tsx'
import { useViewerContextQuery } from '../../entities/viewer/api/queries.ts'
import { useExportTeamsCsvMutation } from '../../features/export-data/api/queries.ts'
import { useGlobalFilters } from '../../features/filters/model/GlobalFiltersContext.tsx'
import { ApiError } from '../../shared/api/ApiError.ts'
import { useDebouncedValue } from '../../shared/lib/useDebouncedValue.ts'
import { Button } from '../../shared/ui/Button/Button.tsx'
import { Card } from '../../shared/ui/Card/Card.tsx'
import { Field } from '../../shared/ui/Field/Field.tsx'
import { PageState } from '../../shared/ui/PageState/PageState.tsx'
import { TextInput } from '../../shared/ui/TextInput/TextInput.tsx'
import './TeamsPage.css'

export function TeamsPage() {
  const navigate = useNavigate()
  const { filters } = useGlobalFilters()
  const viewerContextQuery = useViewerContextQuery()
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [sortBy, setSortBy] = useState<TeamSortField>('velocity')
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc')
  const debouncedSearch = useDebouncedValue(search, 400)
  const teamFilters = {
    timePreset: filters.timeRange.preset,
    from: filters.timeRange.from,
    to: filters.timeRange.to,
    teamId: filters.teamId === 'all' ? undefined : filters.teamId,
    search: debouncedSearch,
    sortBy,
    sortOrder,
    page,
    pageSize: 10,
  }
  const teamsQuery = useTeamsQuery(teamFilters)
  const exportTeamsCsvMutation = useExportTeamsCsvMutation(teamFilters)

  return (
    <div className="teams-page">
      <Card className="teams-page__controls">
        <Field label="Search teams">
          <TextInput
            onChange={(event) => {
              setSearch(event.target.value)
              setPage(1)
            }}
            placeholder="Northstar, Atlas, Foundry..."
            value={search}
          />
        </Field>

        <div className="teams-page__actions">
          <Button
            disabled={
              viewerContextQuery.data?.restrictedActions.includes('export_csv') ??
              false
            }
            loading={exportTeamsCsvMutation.isPending}
            onClick={() => {
              void exportTeamsCsvMutation.mutateAsync().catch(() => undefined)
            }}
            variant="outline"
          >
            Export CSV
          </Button>
          <Button
            onClick={() => {
              setSortOrder((currentOrder) =>
                currentOrder === 'asc' ? 'desc' : 'asc',
              )
            }}
            variant="ghost"
          >
            Order: {sortOrder}
          </Button>
        </div>
      </Card>

      <div className="teams-page__content">
        {teamsQuery.isPending ? (
          <PageState
            description="Loading the scoped team portfolio, sort state and current page."
            title="Preparing teams overview"
          />
        ) : teamsQuery.error instanceof ApiError ? (
          <PageState
            description={teamsQuery.error.message}
            title={
              teamsQuery.error.code === 'FORBIDDEN_SCOPE'
                ? 'Restricted scope'
                : 'Teams failed to load'
            }
            tone={teamsQuery.error.code === 'FORBIDDEN_SCOPE' ? 'restricted' : 'error'}
          />
        ) : !teamsQuery.data || teamsQuery.data.items.length === 0 ? (
          <PageState
            description="Try a different team scope, date range or search query."
            title="No results found"
          />
        ) : (
          <>
            <TeamsTable
              items={teamsQuery.data.items}
              onSelectTeam={(teamId) => {
                navigate(`/teams/${teamId}`)
              }}
              onSortChange={(nextSortBy) => {
                setPage(1)
                if (nextSortBy === sortBy) {
                  setSortOrder((currentOrder) =>
                    currentOrder === 'asc' ? 'desc' : 'asc',
                  )
                  return
                }

                setSortBy(nextSortBy)
                setSortOrder('desc')
              }}
              sortBy={sortBy}
              sortOrder={sortOrder}
            />

            <div className="teams-page__pagination">
              <Button
                disabled={page === 1}
                onClick={() => {
                  setPage((currentPage) => currentPage - 1)
                }}
                variant="ghost"
              >
                Previous
              </Button>
              <span>
                Page {teamsQuery.data.page} of{' '}
                {Math.max(
                  1,
                  Math.ceil(teamsQuery.data.total / teamsQuery.data.pageSize),
                )}
              </span>
              <Button
                disabled={page * teamsQuery.data.pageSize >= teamsQuery.data.total}
                onClick={() => {
                  setPage((currentPage) => currentPage + 1)
                }}
                variant="ghost"
              >
                Next
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
