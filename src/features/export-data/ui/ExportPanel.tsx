import { useEffect, useState } from 'react'
import type { TimeRange } from '../../../shared/lib/timeRange.ts'
import { Button } from '../../../shared/ui/Button/Button.tsx'
import { Card } from '../../../shared/ui/Card/Card.tsx'
import { useTeamOptionsQuery } from '../../../entities/team/api/queries.ts'
import {
  useCreateJsonExportMutation,
  useExportHistoryQuery,
} from '../api/queries.ts'
import './ExportPanel.css'

interface ExportPanelProps {
  disabled?: boolean
  suggestedTeamId?: string
  timeRange: TimeRange
}

export function ExportPanel({
  disabled = false,
  suggestedTeamId,
  timeRange,
}: ExportPanelProps) {
  const teamOptionsQuery = useTeamOptionsQuery()
  const exportHistoryQuery = useExportHistoryQuery(7)
  const createJsonExportMutation = useCreateJsonExportMutation()
  const [selectedTeamIds, setSelectedTeamIds] = useState<string[]>([])

  useEffect(() => {
    if (teamOptionsQuery.data && selectedTeamIds.length === 0) {
      const defaultTeamId =
        suggestedTeamId && suggestedTeamId !== 'all'
          ? suggestedTeamId
          : teamOptionsQuery.data[0]?.id

      if (defaultTeamId) {
        setSelectedTeamIds([defaultTeamId])
      }
    }
  }, [selectedTeamIds.length, suggestedTeamId, teamOptionsQuery.data])

  return (
    <Card className="export-panel" tone="tinted">
      <div className="export-panel__header">
        <div>
          <p className="export-panel__eyebrow">Export</p>
          <h3 className="export-panel__title">JSON snapshots</h3>
        </div>
        <Button
          disabled={disabled || selectedTeamIds.length === 0}
          loading={createJsonExportMutation.isPending}
          onClick={() => {
            void createJsonExportMutation
              .mutateAsync({
                teamIds: selectedTeamIds,
                timeRange,
              })
              .catch(() => undefined)
          }}
          size="sm"
        >
          Export JSON
        </Button>
      </div>

      <div className="export-panel__teams">
        {(teamOptionsQuery.data ?? []).map((team) => {
          const isSelected = selectedTeamIds.includes(team.id)

          return (
            <label key={team.id} className="export-panel__team-option">
              <input
                checked={isSelected}
                disabled={disabled}
                onChange={(event) => {
                  setSelectedTeamIds((currentItems) =>
                    event.target.checked
                      ? [...currentItems, team.id]
                      : currentItems.filter((item) => item !== team.id),
                  )
                }}
                type="checkbox"
              />
              <span>{team.name}</span>
            </label>
          )
        })}
      </div>

      {disabled ? (
        <p className="export-panel__restricted">
          Export is restricted for the current role preview.
        </p>
      ) : null}

      {createJsonExportMutation.data ? (
        <p className="export-panel__success">
          Ready: {createJsonExportMutation.data.scopeLabel}
        </p>
      ) : null}

      <div className="export-panel__history">
        <p className="export-panel__history-title">Last 7 days</p>
        <ul className="export-panel__history-list">
          {(exportHistoryQuery.data?.items ?? []).map((item) => (
            <li key={item.exportId}>
              <strong>{item.scopeLabel}</strong>
              <span>{item.createdAt.slice(0, 10)}</span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  )
}
