import type {
  TeamDetailDto,
  TeamListItemDto,
  TeamListResponseDto,
  TeamOptionDto,
  TeamOptionsResponseDto,
} from './dto.ts'
import type {
  TeamDetail,
  TeamListItem,
  TeamListResponse,
  TeamOption,
} from '../model/types.ts'

export function mapTeamListItemDto(dto: TeamListItemDto): TeamListItem {
  return {
    id: dto.id,
    name: dto.name,
    avatar: dto.avatar,
    leadName: dto.lead_name,
    memberCount: dto.member_count,
    averageVelocity: dto.average_velocity,
    completionRate: dto.completion_rate,
    cycleTimeHours: dto.cycle_time_hours,
    alertLevel: dto.alert_level,
  }
}

export function mapTeamListResponseDto(dto: TeamListResponseDto): TeamListResponse {
  return {
    items: dto.items.map(mapTeamListItemDto),
    page: dto.page,
    pageSize: dto.page_size,
    total: dto.total,
  }
}

export function mapTeamDetailDto(dto: TeamDetailDto): TeamDetail {
  return {
    id: dto.id,
    name: dto.name,
    avatar: dto.avatar,
    leadName: dto.lead_name,
    memberCount: dto.member_count,
    averageVelocity: dto.average_velocity,
    completionRate: dto.completion_rate,
    cycleTimeHours: dto.cycle_time_hours,
    reviewHealth: dto.review_health,
    focusNote: dto.focus_note,
  }
}

export function mapTeamOptionDto(dto: TeamOptionDto): TeamOption {
  return {
    id: dto.id,
    name: dto.name,
    shortCode: dto.short_code,
  }
}

export function mapTeamOptionsResponseDto(dto: TeamOptionsResponseDto) {
  return dto.teams.map(mapTeamOptionDto)
}
