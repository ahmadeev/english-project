import { useEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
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

const TEAM_SORT_FIELDS: TeamSortField[] = [
  'completionRate',
  'cycleTime',
  'name',
  'velocity',
]

function getTeamSortField(value: string | null): TeamSortField {
  return TEAM_SORT_FIELDS.includes(value as TeamSortField)
    ? (value as TeamSortField)
    : 'velocity'
}

function getSortOrder(value: string | null): SortOrder {
  return value === 'asc' ? 'asc' : 'desc'
}

function getPage(value: string | null) {
  const page = Number(value ?? '1')

  return Number.isFinite(page) && page > 0 ? page : 1
}

export function TeamsPage() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const { filters } = useGlobalFilters()
  const viewerContextQuery = useViewerContextQuery()
  const [search, setSearch] = useState(searchParams.get('search') ?? '')
  const [page, setPage] = useState(() => getPage(searchParams.get('page')))
  const [sortBy, setSortBy] = useState<TeamSortField>(() =>
    getTeamSortField(searchParams.get('sort')),
  )
  const [sortOrder, setSortOrder] = useState<SortOrder>(() =>
    getSortOrder(searchParams.get('order')),
  )
  const debouncedSearch = useDebouncedValue(search, 400)
  const searchRef = useRef(search)
  const debouncedSearchRef = useRef(debouncedSearch)

  searchRef.current = search
  debouncedSearchRef.current = debouncedSearch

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

  useEffect(() => {
    const nextSearch = searchParams.get('search') ?? ''
    const nextSortBy = getTeamSortField(searchParams.get('sort'))
    const nextSortOrder = getSortOrder(searchParams.get('order'))
    const nextPage = getPage(searchParams.get('page'))

    const hasPendingSearchInput = searchRef.current !== debouncedSearchRef.current

    setSearch((currentSearch) =>
      hasPendingSearchInput || currentSearch === nextSearch
        ? currentSearch
        : nextSearch,
    )
    setSortBy((currentSortBy) =>
      currentSortBy === nextSortBy ? currentSortBy : nextSortBy,
    )
    setSortOrder((currentSortOrder) =>
      currentSortOrder === nextSortOrder ? currentSortOrder : nextSortOrder,
    )
    setPage((currentPage) => (currentPage === nextPage ? currentPage : nextPage))
  }, [searchParams])

  useEffect(() => {
    setSearchParams((currentSearchParams) => {
      const nextSearchParams = new URLSearchParams(currentSearchParams)

      if (debouncedSearch) {
        nextSearchParams.set('search', debouncedSearch)
      } else {
        nextSearchParams.delete('search')
      }

      nextSearchParams.set('sort', sortBy)
      nextSearchParams.set('order', sortOrder)

      if (page > 1) {
        nextSearchParams.set('page', String(page))
      } else {
        nextSearchParams.delete('page')
      }

      return nextSearchParams
    }, { replace: true })
  }, [debouncedSearch, page, setSearchParams, sortBy, sortOrder])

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
