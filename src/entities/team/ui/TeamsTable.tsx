import { Button } from '../../../shared/ui/Button/Button.tsx'
import { SortIcon } from '../../../shared/ui/SortIcon/SortIcon.tsx'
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

  function getSortDirection(field: TeamSortField) {
    return sortBy === field ? sortOrder : 'inactive'
  }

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
                <SortIcon direction={getSortDirection('name')} />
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
                <SortIcon direction={getSortDirection('velocity')} />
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
                <SortIcon direction={getSortDirection('completionRate')} />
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
                <SortIcon direction={getSortDirection('cycleTime')} />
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
