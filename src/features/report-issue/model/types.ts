export type IssueCategory =
  | 'collaboration_risk'
  | 'low_commit_activity'
  | 'oversized_pr'
  | 'review_delay'

export interface ReportIssueInput {
  teamId: string
  memberId: string
  category: IssueCategory
  description: string
  anonymous: boolean
}

export interface ReportIssueResult {
  reportId: string
  status: 'created'
  submittedAt: string
}
