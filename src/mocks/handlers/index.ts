import { analyticsHandlers } from './analytics.ts'
import { exportHandlers } from './exports.ts'
import { memberHandlers } from './members.ts'
import { reportIssueHandlers } from './reportIssue.ts'
import { teamsHandlers } from './teams.ts'
import { viewerHandlers } from './viewer.ts'

export const handlers = [
  ...viewerHandlers,
  ...analyticsHandlers,
  ...teamsHandlers,
  ...memberHandlers,
  ...reportIssueHandlers,
  ...exportHandlers,
]
