import { Card } from '../../../shared/ui/Card/Card.tsx'
import { TEAM_HEALTH_LABELS } from '../lib/formatters.ts'
import type { TeamDetail } from '../model/types.ts'
import './TeamSpotlight.css'

interface TeamSpotlightProps {
  team: TeamDetail
}

export function TeamSpotlight({ team }: TeamSpotlightProps) {
  return (
    <Card className="team-spotlight" tone="contrast">
      <div className="team-spotlight__header">
        <span className="team-spotlight__avatar">{team.avatar}</span>
        <div>
          <p className="team-spotlight__eyebrow">Team</p>
          <h2 className="team-spotlight__title">{team.name}</h2>
        </div>
      </div>

      <div className="team-spotlight__metrics">
        <div>
          <span>Lead</span>
          <strong>{team.leadName}</strong>
        </div>
        <div>
          <span>Velocity</span>
          <strong>{team.averageVelocity.toFixed(1)}</strong>
        </div>
        <div>
          <span>Completion</span>
          <strong>{Math.round(team.completionRate * 100)}%</strong>
        </div>
        <div>
          <span>Review health</span>
          <strong>{TEAM_HEALTH_LABELS[team.reviewHealth]}</strong>
        </div>
      </div>

      <p className="team-spotlight__note">{team.focusNote}</p>
    </Card>
  )
}
