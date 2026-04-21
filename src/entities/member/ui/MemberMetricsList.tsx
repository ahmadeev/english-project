import { Button } from '../../../shared/ui/Button/Button.tsx'
import { Card } from '../../../shared/ui/Card/Card.tsx'
import { MEMBER_RISK_LABELS } from '../lib/formatters.ts'
import type { MemberListItem } from '../model/types.ts'
import './MemberMetricsList.css'

interface MemberMetricsListProps {
  canReport: boolean
  items: MemberListItem[]
  onReportIssue: (memberId: string) => void
  selectedMemberId: string
}

export function MemberMetricsList({
  canReport,
  items,
  onReportIssue,
  selectedMemberId,
}: MemberMetricsListProps) {
  return (
    <div className="member-metrics-list">
      {items.map((member) => (
        <Card
          key={member.id}
          className={
            member.id === selectedMemberId
              ? 'member-metrics-list__card member-metrics-list__card_active'
              : 'member-metrics-list__card'
          }
        >
          <div className="member-metrics-list__header">
            <div className="member-metrics-list__identity">
              <span className="member-metrics-list__avatar">{member.avatar}</span>
              <div>
                <strong>{member.name}</strong>
                <span>{member.role}</span>
              </div>
            </div>
            <span className="member-metrics-list__risk">
              {MEMBER_RISK_LABELS[member.issueRisk]}
            </span>
          </div>

          <div className="member-metrics-list__metrics">
            <div>
              <span>Review load</span>
              <strong>{member.reviewLoad}</strong>
            </div>
            <div>
              <span>Review time</span>
              <strong>{member.averageReviewTimeHours.toFixed(1)}h</strong>
            </div>
            <div>
              <span>PR size</span>
              <strong>{member.averagePullRequestSize}</strong>
            </div>
            <div>
              <span>Commits/day</span>
              <strong>{member.commitFrequencyPerDay.toFixed(1)}</strong>
            </div>
          </div>

          <div className="member-metrics-list__footer">
            <p>{member.streakLabel}</p>
            <Button
              disabled={!canReport}
              onClick={() => {
                onReportIssue(member.id)
              }}
              size="sm"
            >
              Report issue
            </Button>
          </div>
        </Card>
      ))}
    </div>
  )
}
