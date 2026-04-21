import type { MemberIssueRisk } from '../model/types.ts'

export const MEMBER_RISK_LABELS: Record<MemberIssueRisk, string> = {
  critical: 'Critical',
  steady: 'Steady',
  watch: 'Watch',
}
