import type {
  AnalyticsActivityDto,
  AnalyticsDistributionDto,
  AnalyticsHeatmapDto,
  AnalyticsSummaryDto,
} from '../../entities/analytics/api/dto.ts'
import type {
  MemberListResponseDto,
  MemberOptionsResponseDto,
} from '../../entities/member/api/dto.ts'
import type { ReportListResponseDto } from '../../entities/report/api/dto.ts'
import type {
  ReportCategory,
  ReportStatus,
} from '../../entities/report/model/types.ts'
import type {
  TeamDetailDto,
  TeamListResponseDto,
  TeamOptionsResponseDto,
} from '../../entities/team/api/dto.ts'
import type { ViewerContextDto, ViewerRoleDto } from '../../entities/viewer/api/dto.ts'
import type {
  CsvExportResultDto,
  ExportHistoryDto,
  JsonExportJobDto,
} from '../../features/export-data/api/dto.ts'
import type { ReportIssueInput } from '../../features/report-issue/model/types.ts'

type TeamAlertLevel = 'critical' | 'good' | 'watch'
type TeamReviewHealth = 'critical' | 'steady' | 'watch'
type MemberIssueRisk = 'critical' | 'steady' | 'watch'

interface TeamSeed {
  id: string
  name: string
  avatar: string
  leadName: string
  memberCount: number
  averageVelocity: number
  completionRate: number
  cycleTimeHours: number
  alertLevel: TeamAlertLevel
  reviewHealth: TeamReviewHealth
  focusNote: string
}

interface MemberSeed {
  id: string
  teamId: string
  name: string
  avatar: string
  role: string
  reviewLoad: number
  averageReviewTimeHours: number
  averagePullRequestSize: number
  commitFrequencyPerDay: number
  issueRisk: MemberIssueRisk
  streakLabel: string
}

interface ReportSeed {
  id: string
  memberId: string
  teamId: string
  category: ReportCategory
  description: string
  anonymous: boolean
  status: ReportStatus
  sentAt: string
  submittedByMemberId: string
  viewedAt?: string
}

export class FakeServerError extends Error {
  code: string
  status: number

  constructor(code: string, message: string, status: number) {
    super(message)

    this.code = code
    this.status = status
  }
}

const REFERENCE_NOW = new Date('2026-04-21T11:30:00.000Z')
const TEAM_NAMES = [
  ['Northstar', 'Platform'],
  ['Signal', 'Forge'],
  ['Atlas', 'API'],
  ['Delta', 'Core'],
  ['Ironclad', 'Growth'],
  ['Foundry', 'Experience'],
  ['Harbor', 'Data'],
  ['Pioneer', 'Search'],
  ['Helix', 'Billing'],
  ['Summit', 'Infra'],
  ['Beacon', 'Portal'],
  ['Granite', 'Checkout'],
]
const FIRST_NAMES = [
  'Iris',
  'Maya',
  'Jonah',
  'Selene',
  'Noah',
  'Leah',
  'Tariq',
  'Avery',
  'Daria',
  'Elio',
  'Farah',
  'Nina',
]
const LAST_NAMES = [
  'Hale',
  'Chen',
  'Foster',
  'Khan',
  'Mercer',
  'Vale',
  'Price',
  'Morrow',
  'Sato',
  'Rios',
  'Quinn',
  'Lennox',
]
const MEMBER_ROLES = [
  'Senior Engineer',
  'Backend Engineer',
  'Frontend Engineer',
  'Platform Engineer',
  'QA Engineer',
  'Data Engineer',
]
const FOCUS_NOTES = [
  'Review flow is stable, but late-week PR size grows.',
  'Velocity is strong, though merge batching creates Thursday spikes.',
  'Cycle time is improving after stricter scope control.',
  'Commit rhythm is steady, but review load is concentrated in two members.',
]

function pad(value: number) {
  return value.toString().padStart(2, '0')
}

function toIsoDate(date: Date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

function shiftDays(date: Date, days: number) {
  const nextDate = new Date(date)

  nextDate.setDate(nextDate.getDate() + days)

  return nextDate
}

function round(value: number, digits = 1) {
  const multiplier = 10 ** digits

  return Math.round(value * multiplier) / multiplier
}

function buildInitials(first: string, second: string) {
  return `${first[0]}${second[0]}`.toUpperCase()
}

function getSeedFromId(value?: string) {
  if (!value) {
    return 11
  }

  const numbers = value.replace(/\D/g, '')

  return numbers.length > 0 ? Number(numbers) : 11
}

function buildTeams() {
  const teams: TeamSeed[] = []

  for (let index = 1; index <= 56; index += 1) {
    const [nameLeft, nameRight] = TEAM_NAMES[(index - 1) % TEAM_NAMES.length]
    const teamName =
      index <= TEAM_NAMES.length
        ? `${nameLeft} ${nameRight}`
        : `${nameLeft} ${nameRight} ${index}`

    teams.push({
      id: `team-${pad(index)}`,
      name: teamName,
      avatar: buildInitials(nameLeft, nameRight),
      leadName: `${FIRST_NAMES[index % FIRST_NAMES.length]} ${LAST_NAMES[index % LAST_NAMES.length]}`,
      memberCount: 5 + (index % 3),
      averageVelocity: round(22 + (index % 9) * 2.7, 1),
      completionRate: round(0.74 + ((index * 7) % 20) / 100, 2),
      cycleTimeHours: round(12 + (index % 10) * 1.8, 1),
      alertLevel:
        index % 8 === 0 ? 'critical' : index % 5 === 0 ? 'watch' : 'good',
      reviewHealth:
        index % 8 === 0 ? 'critical' : index % 3 === 0 ? 'watch' : 'steady',
      focusNote: FOCUS_NOTES[index % FOCUS_NOTES.length],
    })
  }

  return teams
}

function buildMembers(teams: TeamSeed[]) {
  const members: MemberSeed[] = []

  teams.forEach((team, teamIndex) => {
    for (let memberIndex = 0; memberIndex < team.memberCount; memberIndex += 1) {
      const firstName =
        FIRST_NAMES[(teamIndex + memberIndex) % FIRST_NAMES.length]
      const lastName =
        LAST_NAMES[(teamIndex * 2 + memberIndex) % LAST_NAMES.length]

      const reviewLoad = 7 + ((teamIndex + memberIndex * 3) % 15)
      const reviewTime = round(3.4 + ((teamIndex + memberIndex) % 9) * 0.7, 1)
      const commitFrequency = round(
        1.8 + ((teamIndex + memberIndex * 2) % 8) * 0.45,
        1,
      )

      members.push({
        id: `member-${pad(teamIndex + 1)}${pad(memberIndex + 1)}`,
        teamId: team.id,
        name: `${firstName} ${lastName}`,
        avatar: buildInitials(firstName, lastName),
        role: MEMBER_ROLES[(teamIndex + memberIndex) % MEMBER_ROLES.length],
        reviewLoad,
        averageReviewTimeHours: reviewTime,
        averagePullRequestSize: 140 + ((teamIndex + 3) * (memberIndex + 2) * 11) % 260,
        commitFrequencyPerDay: commitFrequency,
        issueRisk:
          reviewTime > 8
            ? 'critical'
            : reviewTime > 6.5 || reviewLoad > 16
              ? 'watch'
              : 'steady',
        streakLabel: `${3 + ((teamIndex + memberIndex) % 5)} day shipping streak`,
      })
    }
  })

  return members
}

const teams = buildTeams()
const members = buildMembers(teams)
const CURRENT_TEAM_MEMBER_ID = 'member-0301'
const HEATMAP_DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const reportedIssueKeys = new Set<string>()
const reports: ReportSeed[] = buildReports()
const exportHistory: JsonExportJobDto[] = [
  {
    export_id: 'export-20260420-004',
    status: 'ready',
    download_url: '/downloads/export-20260420-004.json',
    created_at: '2026-04-20T15:40:00.000Z',
    scope_label: 'Northstar Platform - last 7 days',
  },
  {
    export_id: 'export-20260419-002',
    status: 'ready',
    download_url: '/downloads/export-20260419-002.json',
    created_at: '2026-04-19T10:10:00.000Z',
    scope_label: '3 teams - last 7 days',
  },
]
let currentViewerRole: ViewerRoleDto = 'team_lead'

function getViewerScope(role: ViewerRoleDto) {
  if (role === 'engineering_manager') {
    return {
      accessibleTeamIds: teams.map((team) => team.id),
      restrictedActions: [],
      accessNotice: 'Full org visibility is enabled for preview.',
    }
  }

  if (role === 'team_member') {
    return {
      accessibleTeamIds: ['team-03'],
      restrictedActions: ['export_json', 'export_csv', 'report_any_member'],
      accessNotice:
        'MVP stub: team members can inspect only their team and have limited actions.',
    }
  }

  return {
    accessibleTeamIds: ['team-03', 'team-08', 'team-14', 'team-21'],
    restrictedActions: ['export_json'],
    accessNotice:
      'MVP stub: team leads can inspect their scoped teams and export CSV only.',
  }
}

function getViewerContext(): ViewerContextDto {
  const scope = getViewerScope(currentViewerRole)

  return {
    role: currentViewerRole,
    available_roles: ['engineering_manager', 'team_lead', 'team_member'],
    accessible_team_ids: scope.accessibleTeamIds,
    restricted_actions: scope.restrictedActions,
    access_notice: scope.accessNotice,
  }
}

function assertTeamAccess(teamId?: string) {
  if (!teamId) {
    return
  }

  const { accessibleTeamIds } = getViewerScope(currentViewerRole)

  if (!accessibleTeamIds.includes(teamId)) {
    throw new FakeServerError(
      'FORBIDDEN_SCOPE',
      'This team is outside the current stubbed access scope.',
      403,
    )
  }
}

function getVisibleTeams(teamId?: string) {
  const { accessibleTeamIds } = getViewerScope(currentViewerRole)
  const scopedTeams = teams.filter((team) => accessibleTeamIds.includes(team.id))

  if (!teamId) {
    return scopedTeams
  }

  assertTeamAccess(teamId)

  return scopedTeams.filter((team) => team.id === teamId)
}

function getVisibleMembers(teamId?: string) {
  const visibleTeams = getVisibleTeams(teamId)
  const visibleTeamIds = visibleTeams.map((team) => team.id)

  return members.filter((member) => visibleTeamIds.includes(member.teamId))
}

function getDaysBetween(from: string, to: string) {
  const fromDate = new Date(from)
  const toDate = new Date(to)
  const difference = toDate.getTime() - fromDate.getTime()

  return Math.max(1, Math.floor(difference / 86_400_000) + 1)
}

function createDateLabel(date: string) {
  return new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(
    new Date(date),
  )
}

function getHeatmapDayIndex(date: Date) {
  return (date.getDay() + 6) % 7
}

function pickTeamById(teamId: string) {
  const team = teams.find((teamItem) => teamItem.id === teamId)

  if (!team) {
    throw new FakeServerError('TEAM_NOT_FOUND', 'Team not found.', 404)
  }

  return team
}

function getSummary(query: URLSearchParams): AnalyticsSummaryDto {
  const teamId = query.get('teamId') ?? undefined
  const memberId = query.get('memberId') ?? undefined
  const visibleTeams = getVisibleTeams(teamId)
  const scopeSeed = getSeedFromId(memberId ?? teamId)

  if (memberId) {
    const member = members.find((memberItem) => memberItem.id === memberId)

    if (!member) {
      throw new FakeServerError('MEMBER_NOT_FOUND', 'Member not found.', 404)
    }

    assertTeamAccess(member.teamId)

    return {
      total_pull_requests: 14 + scopeSeed % 16,
      average_review_time_hours: member.averageReviewTimeHours,
      average_pull_request_size: member.averagePullRequestSize,
      commit_frequency_per_day: member.commitFrequencyPerDay,
      signal_label:
        member.issueRisk === 'critical'
          ? 'Individual flow needs attention'
          : 'Individual contribution is steady',
      trend_delta_percent: (scopeSeed % 12) - 4,
    }
  }

  const totalVelocity = visibleTeams.reduce(
    (sum, team) => sum + team.averageVelocity,
    0,
  )
  const totalCycleTime = visibleTeams.reduce(
    (sum, team) => sum + team.cycleTimeHours,
    0,
  )
  const totalCompletionRate = visibleTeams.reduce(
    (sum, team) => sum + team.completionRate,
    0,
  )
  const averageVelocity = totalVelocity / visibleTeams.length
  const averageCycleTime = totalCycleTime / visibleTeams.length
  const averageCompletionRate = totalCompletionRate / visibleTeams.length

  return {
    total_pull_requests: Math.round(averageVelocity * visibleTeams.length * 0.92),
    average_review_time_hours: round(averageCycleTime / 3, 1),
    average_pull_request_size: Math.round(180 + scopeSeed * 7 + averageVelocity),
    commit_frequency_per_day: round(averageCompletionRate * 24, 1),
    signal_label:
      averageCompletionRate > 0.86
        ? 'Healthy review throughput'
        : 'Watch completion drift',
    trend_delta_percent: (scopeSeed % 18) - 5,
  }
}

function getActivity(query: URLSearchParams): AnalyticsActivityDto {
  const from = query.get('from') ?? toIsoDate(shiftDays(REFERENCE_NOW, -6))
  const to = query.get('to') ?? toIsoDate(REFERENCE_NOW)
  const days = getDaysBetween(from, to)
  const scopeSeed = getSeedFromId(query.get('memberId') ?? query.get('teamId') ?? undefined)
  const points = Array.from({ length: days }, (_, index) => {
    const date = toIsoDate(shiftDays(new Date(from), index))
    const pullRequests = 9 + ((scopeSeed + index * 3) % 12)
    const merges = Math.max(4, pullRequests - (scopeSeed % 4) - 1)
    const commits = pullRequests * 2 + 4 + ((scopeSeed + index) % 7)

    return {
      date,
      label: createDateLabel(date),
      pull_requests: pullRequests,
      merges,
      commits,
    }
  })

  return { points }
}

function getDistribution(query: URLSearchParams): AnalyticsDistributionDto {
  const from = query.get('from') ?? toIsoDate(shiftDays(REFERENCE_NOW, -6))
  const to = query.get('to') ?? toIsoDate(REFERENCE_NOW)
  const days = getDaysBetween(from, to)
  const scopeSeed = getSeedFromId(query.get('memberId') ?? query.get('teamId') ?? undefined)
  const periodMultiplier = days / 7
  const ranges = [
    [0, 99],
    [100, 199],
    [200, 299],
    [300, 399],
    [400, 599],
    [600, 999],
  ]

  return {
    buckets: ranges.map(([rangeStart, rangeEnd], index) => ({
      label: `${rangeStart}-${rangeEnd}`,
      range_start: rangeStart,
      range_end: rangeEnd,
      count: Math.max(
        1,
        Math.round((3 + ((scopeSeed + index * 4 + days) % 16)) * periodMultiplier),
      ),
    })),
  }
}

function getHeatmap(query: URLSearchParams): AnalyticsHeatmapDto {
  const from = query.get('from') ?? toIsoDate(shiftDays(REFERENCE_NOW, -6))
  const to = query.get('to') ?? toIsoDate(REFERENCE_NOW)
  const days = getDaysBetween(from, to)
  const slots = ['07:00', '09:00', '11:00', '13:00', '15:00', '17:00', '19:00']
  const scopeSeed = getSeedFromId(query.get('memberId') ?? query.get('teamId') ?? undefined)
  const countsByDayAndSlot = HEATMAP_DAY_LABELS.map(() =>
    slots.map(() => 0),
  )

  for (let dayIndex = 0; dayIndex < days; dayIndex += 1) {
    const date = shiftDays(new Date(from), dayIndex)
    const weekdayIndex = getHeatmapDayIndex(date)

    slots.forEach((_, slotIndex) => {
      countsByDayAndSlot[weekdayIndex][slotIndex] +=
        (scopeSeed + dayIndex * 3 + slotIndex * 2) % 8
    })
  }

  const maxCount = Math.max(...countsByDayAndSlot.flat(), 1)
  const cells = HEATMAP_DAY_LABELS.flatMap((dayLabel, dayIndex) =>
    slots.map((slotLabel, slotIndex) => {
      const count = countsByDayAndSlot[dayIndex][slotIndex]

      return {
        day_label: dayLabel,
        slot_label: slotLabel,
        count,
        intensity: round(count / maxCount, 2),
      }
    }),
  )

  return { cells }
}

function getTeamsList(query: URLSearchParams): TeamListResponseDto {
  const search = (query.get('search') ?? '').toLowerCase()
  const sortBy = query.get('sortBy') ?? 'velocity'
  const sortOrder = query.get('sortOrder') ?? 'desc'
  const page = Number(query.get('page') ?? '1')
  const pageSize = Number(query.get('pageSize') ?? '10')
  const filteredTeams = getVisibleTeams(query.get('teamId') ?? undefined)
    .filter((team) => team.name.toLowerCase().includes(search))
    .sort((leftTeam, rightTeam) => {
      const factor = sortOrder === 'asc' ? 1 : -1

      if (sortBy === 'name') {
        return leftTeam.name.localeCompare(rightTeam.name) * factor
      }

      if (sortBy === 'completionRate') {
        return (leftTeam.completionRate - rightTeam.completionRate) * factor
      }

      if (sortBy === 'cycleTime') {
        return (leftTeam.cycleTimeHours - rightTeam.cycleTimeHours) * factor
      }

      return (leftTeam.averageVelocity - rightTeam.averageVelocity) * factor
    })

  const startIndex = (page - 1) * pageSize
  const items = filteredTeams.slice(startIndex, startIndex + pageSize)

  return {
    items: items.map((team) => ({
      id: team.id,
      name: team.name,
      avatar: team.avatar,
      lead_name: team.leadName,
      member_count: team.memberCount,
      average_velocity: team.averageVelocity,
      completion_rate: team.completionRate,
      cycle_time_hours: team.cycleTimeHours,
      alert_level: team.alertLevel,
    })),
    page,
    page_size: pageSize,
    total: filteredTeams.length,
  }
}

function getTeamDetail(teamId: string): TeamDetailDto {
  assertTeamAccess(teamId)

  const team = pickTeamById(teamId)

  return {
    id: team.id,
    name: team.name,
    avatar: team.avatar,
    lead_name: team.leadName,
    member_count: team.memberCount,
    average_velocity: team.averageVelocity,
    completion_rate: team.completionRate,
    cycle_time_hours: team.cycleTimeHours,
    review_health: team.reviewHealth,
    focus_note: team.focusNote,
  }
}

function getTeamOptions(): TeamOptionsResponseDto {
  return {
    teams: getVisibleTeams().map((team) => ({
      id: team.id,
      name: team.name,
      short_code: team.avatar,
    })),
  }
}

function getTeamMembers(teamId: string, query: URLSearchParams): MemberListResponseDto {
  assertTeamAccess(teamId)

  const memberId = query.get('memberId') ?? undefined
  const sortBy = query.get('sortBy') ?? 'reviewLoad'
  const sortOrder = query.get('sortOrder') ?? 'desc'
  const factor = sortOrder === 'asc' ? 1 : -1

  const items = getVisibleMembers(teamId)
    .filter((member) => (memberId ? member.id === memberId : true))
    .sort((leftMember, rightMember) => {
      if (sortBy === 'name') {
        return leftMember.name.localeCompare(rightMember.name) * factor
      }

      if (sortBy === 'reviewTime') {
        return (
          (leftMember.averageReviewTimeHours -
            rightMember.averageReviewTimeHours) *
          factor
        )
      }

      if (sortBy === 'prSize') {
        return (
          (leftMember.averagePullRequestSize -
            rightMember.averagePullRequestSize) *
          factor
        )
      }

      if (sortBy === 'commitFrequency') {
        return (
          (leftMember.commitFrequencyPerDay -
            rightMember.commitFrequencyPerDay) *
          factor
        )
      }

      return (leftMember.reviewLoad - rightMember.reviewLoad) * factor
    })

  return {
    items: items.map((member) => ({
      id: member.id,
      name: member.name,
      avatar: member.avatar,
      role: member.role,
      review_load: member.reviewLoad,
      average_review_time_hours: member.averageReviewTimeHours,
      average_pull_request_size: member.averagePullRequestSize,
      commit_frequency_per_day: member.commitFrequencyPerDay,
      issue_risk: member.issueRisk,
      streak_label: member.streakLabel,
    })),
  }
}

function getMemberOptions(teamId?: string): MemberOptionsResponseDto {
  return {
    members: getVisibleMembers(teamId).map((member) => ({
      id: member.id,
      team_id: member.teamId,
      name: member.name,
      role: member.role,
    })),
  }
}

function pickMemberById(memberId: string) {
  const member = members.find((memberItem) => memberItem.id === memberId)

  if (!member) {
    throw new FakeServerError('MEMBER_NOT_FOUND', 'Member not found.', 404)
  }

  return member
}

function buildReports() {
  const categories: ReportCategory[] = [
    'review_delay',
    'oversized_pr',
    'low_commit_activity',
    'collaboration_risk',
  ]
  const descriptions = [
    'Review turnaround slowed down noticeably this week.',
    'Pull requests are consistently landing above the expected review size.',
    'Commit activity dropped below the weekly baseline.',
    'Review load is concentrated and handoff quality is slipping.',
  ]
  const reportItems: ReportSeed[] = []

  members.slice(0, 72).forEach((member, index) => {
    const sentAt = shiftDays(REFERENCE_NOW, -((index % 21) + 1))

    sentAt.setHours(9 + (index % 8), (index * 7) % 60, 0, 0)

    reportItems.push({
      id: `report-seed-${pad(index + 1)}`,
      memberId: member.id,
      teamId: member.teamId,
      category: categories[index % categories.length],
      description: descriptions[index % descriptions.length],
      anonymous: index % 3 !== 0,
      status: 'delivered',
      sentAt: sentAt.toISOString(),
      submittedByMemberId:
        index % 9 === 0 ? CURRENT_TEAM_MEMBER_ID : `member-${pad((index % 12) + 1)}01`,
    })
  })

  reportItems.unshift({
    id: 'report-seed-current-member',
    memberId: CURRENT_TEAM_MEMBER_ID,
    teamId: 'team-03',
    category: 'review_delay',
    description: 'Review turnaround slowed down noticeably this week.',
    anonymous: true,
    status: 'delivered',
    sentAt: '2026-04-20T10:20:00.000Z',
    submittedByMemberId: CURRENT_TEAM_MEMBER_ID,
  })

  return reportItems
}

function getVisibleReports(teamId?: string) {
  if (currentViewerRole === 'team_member') {
    if (teamId) {
      assertTeamAccess(teamId)
    }

    return reports.filter(
      (report) => report.submittedByMemberId === CURRENT_TEAM_MEMBER_ID,
    ).filter(
      (report) => (teamId ? report.teamId === teamId : true),
    )
  }

  const visibleTeamIds = getVisibleTeams(teamId).map((team) => team.id)

  return reports.filter((report) => visibleTeamIds.includes(report.teamId))
}

function getReportsList(query: URLSearchParams): ReportListResponseDto {
  const teamId = query.get('teamId') ?? undefined
  const memberId = query.get('memberId') ?? undefined
  const statuses = (query.get('status') ?? '')
    .split(',')
    .filter((status): status is ReportStatus =>
      ['delivered', 'ignored', 'viewed'].includes(status),
    )
  const search = (query.get('search') ?? '').toLowerCase()
  const sortOrder = query.get('sortOrder') ?? 'desc'
  const page = Number(query.get('page') ?? '1')
  const pageSize = Number(query.get('pageSize') ?? '25')
  const from = query.get('from') ?? toIsoDate(shiftDays(REFERENCE_NOW, -6))
  const to = query.get('to') ?? toIsoDate(REFERENCE_NOW)
  const fromTime = new Date(`${from}T00:00:00.000Z`).getTime()
  const toTime = new Date(`${to}T23:59:59.999Z`).getTime()

  const filteredReports = getVisibleReports(teamId)
    .filter((report) => {
      const member = pickMemberById(report.memberId)
      const sentTime = new Date(report.sentAt).getTime()
      const matchesStatus =
        statuses.length > 0 ? statuses.includes(report.status) : true
      const matchesSearch = member.name.toLowerCase().includes(search)
      const matchesMember = memberId ? report.memberId === memberId : true

      return (
        matchesStatus &&
        matchesSearch &&
        matchesMember &&
        sentTime >= fromTime &&
        sentTime <= toTime
      )
    })
    .sort((leftReport, rightReport) => {
      const factor = sortOrder === 'asc' ? 1 : -1

      return (
        (new Date(leftReport.sentAt).getTime() -
          new Date(rightReport.sentAt).getTime()) *
        factor
      )
    })

  const startIndex = (page - 1) * pageSize
  const items = filteredReports.slice(startIndex, startIndex + pageSize)

  return {
    items: items.map((report) => {
      const member = pickMemberById(report.memberId)
      const team = pickTeamById(report.teamId)

      return {
        id: report.id,
        member: {
          id: member.id,
          name: member.name,
          role: member.role,
        },
        team: {
          id: team.id,
          name: team.name,
          avatar: team.avatar,
        },
        category: report.category,
        description: report.description,
        anonymous: report.anonymous,
        status: report.status,
        sent_at: report.sentAt,
        viewed_at: report.viewedAt,
      }
    }),
    page,
    page_size: pageSize,
    total: filteredReports.length,
  }
}

function createIssueReport(input: ReportIssueInput) {
  assertTeamAccess(input.teamId)
  const member = pickMemberById(input.memberId)

  if (member.teamId !== input.teamId) {
    throw new FakeServerError(
      'MEMBER_TEAM_MISMATCH',
      'Selected member does not belong to the selected team.',
      400,
    )
  }

  const duplicateKey = [
    input.teamId,
    input.memberId,
    input.category,
    toIsoDate(REFERENCE_NOW),
  ].join(':')

  if (reportedIssueKeys.has(duplicateKey)) {
    throw new FakeServerError(
      'DUPLICATE_REPORT',
      'A similar issue has already been reported for this member today.',
      409,
    )
  }

  reportedIssueKeys.add(duplicateKey)

  const reportId = `report-${Date.now()}`

  reports.unshift({
    id: reportId,
    memberId: input.memberId,
    teamId: input.teamId,
    category: input.category,
    description: input.description,
    anonymous: input.anonymous,
    status: 'delivered',
    sentAt: REFERENCE_NOW.toISOString(),
    submittedByMemberId:
      currentViewerRole === 'team_member'
        ? CURRENT_TEAM_MEMBER_ID
        : input.memberId,
  })

  return {
    report_id: reportId,
    status: 'created' as const,
    submitted_at: REFERENCE_NOW.toISOString(),
  }
}

function createJsonExport(teamIds: string[], timePreset: string) {
  teamIds.forEach((teamId) => assertTeamAccess(teamId))

  const exportId = `export-${toIsoDate(REFERENCE_NOW).replaceAll('-', '')}-${pad(
    exportHistory.length + 1,
  )}`
  const response: JsonExportJobDto = {
    export_id: exportId,
    status: 'ready',
    download_url: `/downloads/${exportId}.json`,
    created_at: REFERENCE_NOW.toISOString(),
    scope_label: `${teamIds.length} teams - ${
      timePreset === 'last30Days' ? 'last 30 days' : 'last 7 days'
    }`,
  }

  exportHistory.unshift(response)

  return response
}

function getExportHistory(): ExportHistoryDto {
  return {
    items: exportHistory.slice(0, 7),
  }
}

function exportTeamsCsv(): CsvExportResultDto {
  return {
    download_url: '/downloads/teams-20260421.csv',
    file_name: 'teams-20260421.csv',
    generated_at: REFERENCE_NOW.toISOString(),
  }
}

export const fakeDatabase = {
  getViewerContext,
  updateViewerRole(role: ViewerRoleDto) {
    currentViewerRole = role

    return getViewerContext()
  },
  getSummary,
  getActivity,
  getDistribution,
  getHeatmap,
  getTeamsList,
  getTeamDetail,
  getTeamOptions,
  getTeamMembers,
  getMemberOptions,
  getReportsList,
  createIssueReport,
  createJsonExport,
  getExportHistory,
  exportTeamsCsv,
}
