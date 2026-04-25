import { Button } from '../../../shared/ui/Button/Button.tsx'
import { Table } from '../../../shared/ui/Table/Table.tsx'
import {
  formatReportDate,
  REPORT_CATEGORY_LABELS,
  REPORT_STATUS_LABELS,
} from '../lib/formatters.ts'
import type {
  ReportListItem,
  ReportSortField,
  SortOrder,
} from '../model/types.ts'
import './ReportsTable.css'

interface ReportsTableProps {
  items: ReportListItem[]
  sortBy: ReportSortField
  sortOrder: SortOrder
  onSelectReport: (report: ReportListItem) => void
  onSortChange: (nextSortBy: ReportSortField) => void
}

export function ReportsTable({
  items,
  onSelectReport,
  onSortChange,
  sortBy,
  sortOrder,
}: ReportsTableProps) {
  const sortLabel = sortOrder === 'asc' ? 'ascending' : 'descending'
  const dateIndicator = sortBy === 'sentAt' && sortOrder === 'asc' ? '^' : 'v'

  return (
    <div className="reports-table">
      <Table>
        <thead>
          <tr>
            <th>
              <span className="reports-table__heading-text">Member</span>
            </th>
            <th>
              <span className="reports-table__heading-text">Team</span>
            </th>
            <th>
              <span className="reports-table__heading-text">Category</span>
            </th>
            <th>
              <Button
                className="reports-table__heading-button"
                onClick={() => onSortChange('sentAt')}
                size="sm"
                variant="ghost"
              >
                Sent
                <span className="reports-table__heading-indicator" aria-hidden="true">
                  {dateIndicator}
                </span>
              </Button>
            </th>
            <th>
              <span className="reports-table__heading-text">Status</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map((report) => (
            <tr
              key={report.id}
              className="reports-table__row"
              onClick={() => {
                onSelectReport(report)
              }}
            >
              <td>
                <div className="reports-table__member">
                  <strong>{report.member.name}</strong>
                  <span>{report.member.role}</span>
                </div>
              </td>
              <td>
                <div className="reports-table__team">
                  <span className="reports-table__avatar">{report.team.avatar}</span>
                  <span>{report.team.name}</span>
                </div>
              </td>
              <td>{REPORT_CATEGORY_LABELS[report.category]}</td>
              <td>{formatReportDate(report.sentAt)}</td>
              <td>
                <span
                  className={`reports-table__status reports-table__status_${report.status}`}
                >
                  {REPORT_STATUS_LABELS[report.status]}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      <p className="reports-table__meta">Sorted by sent date ({sortLabel})</p>
    </div>
  )
}
