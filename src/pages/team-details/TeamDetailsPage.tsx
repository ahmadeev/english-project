import { useEffect, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { useTeamDetailQuery } from '../../entities/team/api/queries.ts'
import { TeamSpotlight } from '../../entities/team/ui/TeamSpotlight.tsx'
import { useTeamMembersQuery } from '../../entities/member/api/queries.ts'
import type { MemberSortField } from '../../entities/member/model/types.ts'
import { MemberMetricsList } from '../../entities/member/ui/MemberMetricsList.tsx'
import { useViewerContextQuery } from '../../entities/viewer/api/queries.ts'
import { useGlobalFilters } from '../../features/filters/model/GlobalFiltersContext.tsx'
import { ReportIssueDialog } from '../../features/report-issue/ui/ReportIssueDialog.tsx'
import { ApiError } from '../../shared/api/ApiError.ts'
import { Button } from '../../shared/ui/Button/Button.tsx'
import { Card } from '../../shared/ui/Card/Card.tsx'
import { Field } from '../../shared/ui/Field/Field.tsx'
import { PageState } from '../../shared/ui/PageState/PageState.tsx'
import { Select } from '../../shared/ui/Select/Select.tsx'
import './TeamDetailsPage.css'

const MEMBER_SORT_FIELDS: MemberSortField[] = [
  'commitFrequency',
  'name',
  'prSize',
  'reviewLoad',
  'reviewTime',
]

function getMemberSortField(value: string | null): MemberSortField {
  return MEMBER_SORT_FIELDS.includes(value as MemberSortField)
    ? (value as MemberSortField)
    : 'reviewLoad'
}

function getSortOrder(value: string | null): 'asc' | 'desc' {
  return value === 'asc' ? 'asc' : 'desc'
}

export function TeamDetailsPage() {
  const navigate = useNavigate()
  const params = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const teamId = params.teamId ?? ''
  const { filters, setTeamId } = useGlobalFilters()
  const viewerContextQuery = useViewerContextQuery()
  const [sortBy, setSortBy] = useState<MemberSortField>(() =>
    getMemberSortField(searchParams.get('sort')),
  )
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>(() =>
    getSortOrder(searchParams.get('order')),
  )
  const [activeMemberId, setActiveMemberId] = useState('')
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const detailQuery = useTeamDetailQuery(teamId, {
    timePreset: filters.timeRange.preset,
    from: filters.timeRange.from,
    to: filters.timeRange.to,
  })
  const membersQuery = useTeamMembersQuery({
    teamId,
    timePreset: filters.timeRange.preset,
    from: filters.timeRange.from,
    to: filters.timeRange.to,
    memberId: filters.memberId === 'all' ? undefined : filters.memberId,
    sortBy,
    sortOrder,
  })

  useEffect(() => {
    if (teamId) {
      setTeamId(teamId)
    }
  }, [teamId, setTeamId])

  useEffect(() => {
    if (filters.teamId !== 'all' && filters.teamId !== teamId) {
      navigate({
        pathname: `/teams/${filters.teamId}`,
        search: searchParams.toString(),
      })
    }
  }, [filters.teamId, navigate, searchParams, teamId])

  useEffect(() => {
    const nextSortBy = getMemberSortField(searchParams.get('sort'))
    const nextSortOrder = getSortOrder(searchParams.get('order'))

    if (nextSortBy !== sortBy) {
      setSortBy(nextSortBy)
    }

    if (nextSortOrder !== sortOrder) {
      setSortOrder(nextSortOrder)
    }
  }, [searchParams, sortBy, sortOrder])

  useEffect(() => {
    setSearchParams((currentSearchParams) => {
      const nextSearchParams = new URLSearchParams(currentSearchParams)

      nextSearchParams.set('sort', sortBy)
      nextSearchParams.set('order', sortOrder)

      return nextSearchParams
    }, { replace: true })
  }, [setSearchParams, sortBy, sortOrder])

  const pageError = detailQuery.error ?? membersQuery.error

  if (!teamId) {
    return (
      <PageState
        description="Choose a team from the overview table to inspect details."
        title="Team not selected"
      />
    )
  }

  if (detailQuery.isPending || membersQuery.isPending) {
    return (
      <PageState
        description="Loading team summary, member metrics and report flow."
        title="Preparing team detail"
      />
    )
  }

  if (pageError instanceof ApiError) {
    return (
      <PageState
        description={pageError.message}
        title={
          pageError.code === 'FORBIDDEN_SCOPE'
            ? 'Restricted scope'
            : 'Team detail failed to load'
        }
        tone={pageError.code === 'FORBIDDEN_SCOPE' ? 'restricted' : 'error'}
      />
    )
  }

  if (!detailQuery.data || !membersQuery.data) {
    return (
      <PageState
        description="This team does not have a usable detail snapshot."
        title="No team detail"
      />
    )
  }

  const canReport = !!viewerContextQuery.data?.accessibleTeamIds.includes(teamId)

  return (
    <div className="team-details-page">
      <TeamSpotlight team={detailQuery.data} />

      <Card className="team-details-page__controls">
        <Field label="Sort members">
          <Select
            onChange={(event) => {
              setSortBy(
                event.target.value as
                  | 'commitFrequency'
                  | 'name'
                  | 'prSize'
                  | 'reviewLoad'
                  | 'reviewTime',
              )
            }}
            options={[
              { label: 'Review load', value: 'reviewLoad' },
              { label: 'Review time', value: 'reviewTime' },
              { label: 'PR size', value: 'prSize' },
              { label: 'Commit frequency', value: 'commitFrequency' },
              { label: 'Name', value: 'name' },
            ]}
            value={sortBy}
          />
        </Field>

        <Button
          onClick={() => {
            setSortOrder((currentOrder) =>
              currentOrder === 'asc' ? 'desc' : 'asc',
            )
          }}
          variant="outline"
        >
          Order: {sortOrder}
        </Button>
      </Card>

      <MemberMetricsList
        canReport={canReport}
        items={membersQuery.data.items}
        onReportIssue={(memberId) => {
          setActiveMemberId(memberId)
          setIsDialogOpen(true)
        }}
        selectedMemberId={filters.memberId === 'all' ? activeMemberId : filters.memberId}
      />

      <ReportIssueDialog
        defaultMemberId={activeMemberId}
        isOpen={isDialogOpen}
        onClose={() => {
          setIsDialogOpen(false)
        }}
        teamId={teamId}
      />
    </div>
  )
}
