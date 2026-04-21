import { Button } from '../../../shared/ui/Button/Button.tsx'
import { Table } from '../../../shared/ui/Table/Table.tsx'
import { TEAM_HEALTH_LABELS } from '../lib/formatters.ts'
import type {
  SortOrder,
  TeamListItem,
  TeamSortField,
} from '../model/types.ts'
import './TeamsTable.css'

interface TeamsTableProps {
  items: TeamListItem[]
  sortBy: TeamSortField
  sortOrder: SortOrder
  onSelectTeam: (teamId: string) => void
  onSortChange: (nextSortBy: TeamSortField) => void
}

export function TeamsTable({
  items,
  onSelectTeam,
  onSortChange,
  sortBy,
  sortOrder,
}: TeamsTableProps) {
  const sortLabel = sortOrder === 'asc' ? 'ascending' : 'descending'

  return (
    <div className="teams-table">
      <Table>
        <thead>
          <tr>
            <th>
              <Button
                className="teams-table__heading-button"
                onClick={() => onSortChange('name')}
                size="sm"
                variant="ghost"
              >
                Team
              </Button>
            </th>
            <th>
              <span className="teams-table__heading-text">Lead</span>
            </th>
            <th>
              <Button
                className="teams-table__heading-button"
                onClick={() => onSortChange('velocity')}
                size="sm"
                variant="ghost"
              >
                Velocity
              </Button>
            </th>
            <th>
              <Button
                className="teams-table__heading-button"
                onClick={() => onSortChange('completionRate')}
                size="sm"
                variant="ghost"
              >
                Completion
              </Button>
            </th>
            <th>
              <Button
                className="teams-table__heading-button"
                onClick={() => onSortChange('cycleTime')}
                size="sm"
                variant="ghost"
              >
                Cycle time
              </Button>
            </th>
            <th>
              <span className="teams-table__heading-text">Signal</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map((team) => (
            <tr
              key={team.id}
              className="teams-table__row"
              onClick={() => {
                onSelectTeam(team.id)
              }}
            >
              <td>
                <div className="teams-table__identity">
                  <span className="teams-table__avatar">{team.avatar}</span>
                  <div>
                    <strong>{team.name}</strong>
                    <span>{team.memberCount} members</span>
                  </div>
                </div>
              </td>
              <td>{team.leadName}</td>
              <td>{team.averageVelocity.toFixed(1)}</td>
              <td>{Math.round(team.completionRate * 100)}%</td>
              <td>{team.cycleTimeHours.toFixed(1)}h</td>
              <td>{TEAM_HEALTH_LABELS[team.alertLevel]}</td>
            </tr>
          ))}
        </tbody>
      </Table>
      <p className="teams-table__meta">
        Sorted by {sortBy} ({sortLabel})
      </p>
    </div>
  )
}
