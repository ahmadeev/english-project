import { useEffect, useMemo } from 'react'
import { useMemberOptionsQuery } from '../../../entities/member/api/queries.ts'
import { useTeamOptionsQuery } from '../../../entities/team/api/queries.ts'
import { Field } from '../../../shared/ui/Field/Field.tsx'
import { Select } from '../../../shared/ui/Select/Select.tsx'
import { TextInput } from '../../../shared/ui/TextInput/TextInput.tsx'
import { useGlobalFilters } from '../model/GlobalFiltersContext.tsx'
import './GlobalFiltersBar.css'

const TIME_RANGE_OPTIONS = [
  { label: 'Last 7 days', value: 'last7Days' },
  { label: 'Last 30 days', value: 'last30Days' },
  { label: 'Custom range', value: 'custom' },
] as const

interface GlobalFiltersBarProps {
  showMemberFilter?: boolean
}

export function GlobalFiltersBar({ showMemberFilter = true }: GlobalFiltersBarProps) {
  const { filters, setCustomTimeRange, setMemberId, setTeamId, setTimePreset } =
    useGlobalFilters()
  const teamOptionsQuery = useTeamOptionsQuery()
  const memberOptionsQuery = useMemberOptionsQuery({
    teamId: filters.teamId === 'all' ? undefined : filters.teamId,
  })

  const memberOptions = useMemo(
    () => [
      { label: 'All members', value: 'all' },
      ...(memberOptionsQuery.data ?? []).map((member) => ({
        label: member.name,
        value: member.id,
      })),
    ],
    [memberOptionsQuery.data],
  )

  useEffect(() => {
    if (!showMemberFilter) {
      if (filters.memberId !== 'all') {
        setMemberId('all')
      }

      return
    }

    if (filters.memberId === 'all') {
      return
    }

    const optionExists = memberOptions.some(
      (option) => option.value === filters.memberId,
    )

    if (!optionExists) {
      setMemberId('all')
    }
  }, [filters.memberId, memberOptions, setMemberId, showMemberFilter])

  return (
    <div className="global-filters-bar">
      <Field label="Time range">
        <Select
          onChange={(event) => {
            setTimePreset(event.target.value as 'custom' | 'last30Days' | 'last7Days')
          }}
          options={TIME_RANGE_OPTIONS.map((option) => ({
            label: option.label,
            value: option.value,
          }))}
          value={filters.timeRange.preset}
        />
      </Field>

      <Field label="Team">
        <Select
          onChange={(event) => {
            setTeamId(event.target.value)
          }}
          options={[
            { label: 'All visible teams', value: 'all' },
            ...((teamOptionsQuery.data ?? []).map((team) => ({
              label: team.name,
              value: team.id,
            })) ?? []),
          ]}
          value={filters.teamId}
        />
      </Field>

      {showMemberFilter ? (
        <Field label="Member">
          <Select
            onChange={(event) => {
              setMemberId(event.target.value)
            }}
            options={memberOptions}
            value={filters.memberId}
          />
        </Field>
      ) : null}

      {filters.timeRange.preset === 'custom' ? (
        <div className="global-filters-bar__custom-range">
          <Field label="From">
            <TextInput
              onChange={(event) => {
                setCustomTimeRange(event.target.value, filters.timeRange.to)
              }}
              type="date"
              value={filters.timeRange.from}
            />
          </Field>
          <Field label="To">
            <TextInput
              onChange={(event) => {
                setCustomTimeRange(filters.timeRange.from, event.target.value)
              }}
              type="date"
              value={filters.timeRange.to}
            />
          </Field>
        </div>
      ) : null}
    </div>
  )
}
