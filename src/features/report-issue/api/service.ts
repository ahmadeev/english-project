import { requestJson } from '../../../shared/api/httpClient.ts'
import type { ReportIssueInput, ReportIssueResult } from '../model/types.ts'

interface ReportIssueResultDto {
  report_id: string
  status: 'created'
  submitted_at: string
}

export async function createIssueReport(input: ReportIssueInput) {
  const response = await requestJson<ReportIssueResultDto, ReportIssueInput>(
    '/api/issues/reports',
    {
      method: 'POST',
      body: input,
    },
  )

  return {
    reportId: response.report_id,
    status: response.status,
    submittedAt: response.submitted_at,
  } satisfies ReportIssueResult
}
