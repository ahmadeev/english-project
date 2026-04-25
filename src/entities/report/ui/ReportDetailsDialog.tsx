import { Dialog } from '../../../shared/ui/Dialog/Dialog.tsx'
import {
  formatReportDate,
  REPORT_CATEGORY_LABELS,
  REPORT_STATUS_LABELS,
} from '../lib/formatters.ts'
import type { ReportListItem } from '../model/types.ts'
import './ReportDetailsDialog.css'

interface ReportDetailsDialogProps {
  isOpen: boolean
  onClose: () => void
  report?: ReportListItem
}

export function ReportDetailsDialog({
  isOpen,
  onClose,
  report,
}: ReportDetailsDialogProps) {
  return (
    <Dialog
      description="Inspect the submitted report without changing its delivery status."
      isOpen={isOpen}
      onClose={onClose}
      title="Report details"
    >
      {report ? (
        <div className="report-details-dialog">
          <div className="report-details-dialog__summary">
            <div>
              <span>Member</span>
              <strong>{report.member.name}</strong>
            </div>
            <div>
              <span>Team</span>
              <strong>{report.team.name}</strong>
            </div>
            <div>
              <span>Status</span>
              <strong>{REPORT_STATUS_LABELS[report.status]}</strong>
            </div>
          </div>

          <dl className="report-details-dialog__list">
            <div>
              <dt>Category</dt>
              <dd>{REPORT_CATEGORY_LABELS[report.category]}</dd>
            </div>
            <div>
              <dt>Sent</dt>
              <dd>{formatReportDate(report.sentAt)}</dd>
            </div>
            <div>
              <dt>Anonymity</dt>
              <dd>{report.anonymous ? 'Submitted anonymously' : 'Name visible'}</dd>
            </div>
            <div>
              <dt>Report ID</dt>
              <dd>{report.id}</dd>
            </div>
          </dl>

          <section className="report-details-dialog__description">
            <h3>Description</h3>
            <p>{report.description}</p>
          </section>
        </div>
      ) : null}
    </Dialog>
  )
}
