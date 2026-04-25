import { useEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useReportsQuery } from '../../entities/report/api/queries.ts'
import type {
  ReportListItem,
  ReportSortField,
  ReportStatus,
  SortOrder,
} from '../../entities/report/model/types.ts'
import { ReportDetailsDialog } from '../../entities/report/ui/ReportDetailsDialog.tsx'
import { ReportsTable } from '../../entities/report/ui/ReportsTable.tsx'
import { useGlobalFilters } from '../../features/filters/model/GlobalFiltersContext.tsx'
import { ApiError } from '../../shared/api/ApiError.ts'
import { useDebouncedValue } from '../../shared/lib/useDebouncedValue.ts'
import { Button } from '../../shared/ui/Button/Button.tsx'
import { Card } from '../../shared/ui/Card/Card.tsx'
import { Field } from '../../shared/ui/Field/Field.tsx'
import { PageState } from '../../shared/ui/PageState/PageState.tsx'
import { TextInput } from '../../shared/ui/TextInput/TextInput.tsx'
import './ReportsPage.css'

const STATUS_OPTIONS = [
  { label: 'Delivered', value: 'delivered' },
  { label: 'Viewed', value: 'viewed' },
  { label: 'Ignored', value: 'ignored' },
] as const

const REPORTS_PAGE_SIZE = 25
const REPORT_STATUSES: ReportStatus[] = ['delivered', 'viewed', 'ignored']
const REPORT_SORT_FIELDS: ReportSortField[] = ['sentAt']

function getReportStatuses(value: string | null): ReportStatus[] {
  return (value ?? '')
    .split(',')
    .filter((status): status is ReportStatus =>
      REPORT_STATUSES.includes(status as ReportStatus),
    )
}

function getReportSortField(value: string | null): ReportSortField {
  return REPORT_SORT_FIELDS.includes(value as ReportSortField)
    ? (value as ReportSortField)
    : 'sentAt'
}

function getSortOrder(value: string | null): SortOrder {
  return value === 'asc' ? 'asc' : 'desc'
}

function getPage(value: string | null) {
  const page = Number(value ?? '1')

  return Number.isFinite(page) && page > 0 ? page : 1
}

export function ReportsPage() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const { filters } = useGlobalFilters()
  const [search, setSearch] = useState(searchParams.get('search') ?? '')
  const [statuses, setStatuses] = useState<ReportStatus[]>(() =>
    getReportStatuses(searchParams.get('status')),
  )
  const [page, setPage] = useState(() => getPage(searchParams.get('page')))
  const [sortBy, setSortBy] = useState<ReportSortField>(() =>
    getReportSortField(searchParams.get('sort')),
  )
  const [sortOrder, setSortOrder] = useState<SortOrder>(() =>
    getSortOrder(searchParams.get('order')),
  )
  const [selectedReport, setSelectedReport] = useState<ReportListItem>()
  const debouncedSearch = useDebouncedValue(search, 400)
  const searchRef = useRef(search)
  const debouncedSearchRef = useRef(debouncedSearch)

  searchRef.current = search
  debouncedSearchRef.current = debouncedSearch

  useEffect(() => {
    setPage(1)
  }, [
    filters.memberId,
    filters.teamId,
    filters.timeRange.from,
    filters.timeRange.preset,
    filters.timeRange.to,
  ])

  const reportsQuery = useReportsQuery({
    timePreset: filters.timeRange.preset,
    from: filters.timeRange.from,
    to: filters.timeRange.to,
    teamId: filters.teamId === 'all' ? undefined : filters.teamId,
    memberId: filters.memberId === 'all' ? undefined : filters.memberId,
    statuses,
    search: debouncedSearch,
    sortBy,
    sortOrder,
    page,
    pageSize: REPORTS_PAGE_SIZE,
  })

  useEffect(() => {
    const nextSearch = searchParams.get('search') ?? ''
    const nextStatuses = getReportStatuses(searchParams.get('status'))
    const nextSortBy = getReportSortField(searchParams.get('sort'))
    const nextSortOrder = getSortOrder(searchParams.get('order'))
    const nextPage = getPage(searchParams.get('page'))

    const hasPendingSearchInput = searchRef.current !== debouncedSearchRef.current

    setSearch((currentSearch) =>
      hasPendingSearchInput || currentSearch === nextSearch
        ? currentSearch
        : nextSearch,
    )
    setStatuses((currentStatuses) =>
      nextStatuses.join(',') === currentStatuses.join(',')
        ? currentStatuses
        : nextStatuses,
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

      if (statuses.length > 0) {
        nextSearchParams.set('status', statuses.join(','))
      } else {
        nextSearchParams.delete('status')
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
  }, [debouncedSearch, page, setSearchParams, sortBy, sortOrder, statuses])

  function toggleStatus(status: ReportStatus) {
    setStatuses((currentStatuses) => {
      if (currentStatuses.includes(status)) {
        return currentStatuses.filter((currentStatus) => currentStatus !== status)
      }

      return [...currentStatuses, status]
    })
    setPage(1)
  }

  const hasActiveReportFilters =
    filters.memberId !== 'all' || statuses.length > 0 || search.length > 0

  return (
    <div className="reports-page">
      <Card className="reports-page__controls">
        <Field label="Search member">
          <TextInput
            onChange={(event) => {
              setSearch(event.target.value)
              setPage(1)
            }}
            placeholder="Maya Chen, Jonah Foster..."
            value={search}
          />
        </Field>

        <fieldset className="reports-page__status-filter">
          <legend>Status</legend>
          {STATUS_OPTIONS.map((option) => (
            <label key={option.value}>
              <input
                checked={statuses.includes(option.value)}
                onChange={() => {
                  toggleStatus(option.value)
                }}
                type="checkbox"
              />
              <span>{option.label}</span>
            </label>
          ))}
        </fieldset>
      </Card>

      <div className="reports-page__content">
        {reportsQuery.isPending ? (
          <PageState
            description="Loading submitted reports for the current role, team scope and time range."
            title="Preparing reports"
          />
        ) : reportsQuery.error instanceof ApiError ? (
          <PageState
            description={reportsQuery.error.message}
            title={
              reportsQuery.error.code === 'FORBIDDEN_SCOPE'
                ? 'Restricted scope'
                : 'Reports failed to load'
            }
            tone={reportsQuery.error.code === 'FORBIDDEN_SCOPE' ? 'restricted' : 'error'}
          />
        ) : !reportsQuery.data || reportsQuery.data.items.length === 0 ? (
          <PageState
            action={
              <Button
                onClick={() => {
                  navigate('/teams')
                }}
                variant="outline"
              >
                Open teams
              </Button>
            }
            description={
              hasActiveReportFilters
                ? 'Adjust the member, search, date, team or status filters to broaden the report list.'
                : 'Reports sent from member details will appear here. Adjust the global team, date or status filters if you expect existing reports.'
            }
            title={hasActiveReportFilters ? 'No results found' : 'No reports yet'}
          />
        ) : (
          <>
            <ReportsTable
              items={reportsQuery.data.items}
              onSelectReport={(report) => {
                setSelectedReport(report)
              }}
              onSortChange={() => {
                setPage(1)
                setSortOrder((currentOrder) =>
                  currentOrder === 'asc' ? 'desc' : 'asc',
                )
              }}
              sortBy={sortBy}
              sortOrder={sortOrder}
            />

            {reportsQuery.data.total > reportsQuery.data.pageSize ? (
              <div className="reports-page__pagination">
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
                  Page {reportsQuery.data.page} of{' '}
                  {Math.max(
                    1,
                    Math.ceil(reportsQuery.data.total / reportsQuery.data.pageSize),
                  )}
                </span>
                <Button
                  disabled={
                    page * reportsQuery.data.pageSize >= reportsQuery.data.total
                  }
                  onClick={() => {
                    setPage((currentPage) => currentPage + 1)
                  }}
                  variant="ghost"
                >
                  Next
                </Button>
              </div>
            ) : null}
          </>
        )}
      </div>

      <ReportDetailsDialog
        isOpen={Boolean(selectedReport)}
        onClose={() => {
          setSelectedReport(undefined)
        }}
        report={selectedReport}
      />
    </div>
  )
}
