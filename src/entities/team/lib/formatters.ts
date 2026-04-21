import type { TeamAlertLevel, TeamReviewHealth } from '../model/types.ts'

export const TEAM_HEALTH_LABELS: Record<TeamAlertLevel | TeamReviewHealth, string> = {
  critical: 'Critical',
  good: 'Healthy',
  steady: 'Steady',
  watch: 'Watch',
}
