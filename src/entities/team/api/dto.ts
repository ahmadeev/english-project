import type { TeamAlertLevel, TeamReviewHealth } from '../model/types.ts'

export interface TeamListItemDto {
  id: string
  name: string
  avatar: string
  lead_name: string
  member_count: number
  average_velocity: number
  completion_rate: number
  cycle_time_hours: number
  alert_level: TeamAlertLevel
}

export interface TeamListResponseDto {
  items: TeamListItemDto[]
  page: number
  page_size: number
  total: number
}

export interface TeamDetailDto {
  id: string
  name: string
  avatar: string
  lead_name: string
  member_count: number
  average_velocity: number
  completion_rate: number
  cycle_time_hours: number
  review_health: TeamReviewHealth
  focus_note: string
}

export interface TeamOptionDto {
  id: string
  name: string
  short_code: string
}

export interface TeamOptionsResponseDto {
  teams: TeamOptionDto[]
}
