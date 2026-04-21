import type {
  MemberListItemDto,
  MemberListResponseDto,
  MemberOptionDto,
  MemberOptionsResponseDto,
} from './dto.ts'
import type {
  MemberListItem,
  MemberListResponse,
  MemberOption,
} from '../model/types.ts'

export function mapMemberListItemDto(dto: MemberListItemDto): MemberListItem {
  return {
    id: dto.id,
    name: dto.name,
    avatar: dto.avatar,
    role: dto.role,
    reviewLoad: dto.review_load,
    averageReviewTimeHours: dto.average_review_time_hours,
    averagePullRequestSize: dto.average_pull_request_size,
    commitFrequencyPerDay: dto.commit_frequency_per_day,
    issueRisk: dto.issue_risk,
    streakLabel: dto.streak_label,
  }
}

export function mapMemberListResponseDto(
  dto: MemberListResponseDto,
): MemberListResponse {
  return {
    items: dto.items.map(mapMemberListItemDto),
  }
}

export function mapMemberOptionDto(dto: MemberOptionDto): MemberOption {
  return {
    id: dto.id,
    teamId: dto.team_id,
    name: dto.name,
    role: dto.role,
  }
}

export function mapMemberOptionsResponseDto(dto: MemberOptionsResponseDto) {
  return dto.members.map(mapMemberOptionDto)
}
