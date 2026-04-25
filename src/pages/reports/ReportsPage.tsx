import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useReportsQuery } from '../../entities/report/api/queries.ts'
import type {
  ReportListItem,
  ReportStatusFilter,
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
import { Select } from '../../shared/ui/Select/Select.tsx'
import { TextInput } from '../../shared/ui/TextInput/TextInput.tsx'
import './ReportsPage.css'

const STATUS_OPTIONS = [
  { label: 'All statuses', value: 'all' },
  { label: 'Delivered', value: 'delivered' },
  { label: 'Viewed', value: 'viewed' },
  { label: 'Ignored', value: 'ignored' },
] as const

const REPORTS_PAGE_SIZE = 25

export function ReportsPage() {
  const navigate = useNavigate()
  const { filters } = useGlobalFilters()
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<ReportStatusFilter>('all')
  const [page, setPage] = useState(1)
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc')
  const [selectedReport, setSelectedReport] = useState<ReportListItem>()
  const debouncedSearch = useDebouncedValue(search, 400)

  useEffect(() => {
    setPage(1)
  }, [filters.teamId, filters.timeRange.from, filters.timeRange.preset, filters.timeRange.to])

  const reportsQuery = useReportsQuery({
    timePreset: filters.timeRange.preset,
    from: filters.timeRange.from,
    to: filters.timeRange.to,
    teamId: filters.teamId === 'all' ? undefined : filters.teamId,
    status: status === 'all' ? undefined : status,
    search: debouncedSearch,
    sortBy: 'sentAt',
    sortOrder,
    page,
    pageSize: REPORTS_PAGE_SIZE,
  })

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

        <Field label="Status">
          <Select
            onChange={(event) => {
              setStatus(event.target.value as ReportStatusFilter)
              setPage(1)
            }}
            options={STATUS_OPTIONS.map((option) => ({
              label: option.label,
              value: option.value,
            }))}
            value={status}
          />
        </Field>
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
            description="Reports sent from member details will appear here. Adjust the global team, date or status filters if you expect existing reports."
            title="No reports yet"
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
              sortBy="sentAt"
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
