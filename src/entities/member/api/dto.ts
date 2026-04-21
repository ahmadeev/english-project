import type { MemberIssueRisk } from '../model/types.ts'

export interface MemberListItemDto {
  id: string
  name: string
  avatar: string
  role: string
  review_load: number
  average_review_time_hours: number
  average_pull_request_size: number
  commit_frequency_per_day: number
  issue_risk: MemberIssueRisk
  streak_label: string
}

export interface MemberListResponseDto {
  items: MemberListItemDto[]
}

export interface MemberOptionDto {
  id: string
  team_id: string
  name: string
  role: string
}

export interface MemberOptionsResponseDto {
  members: MemberOptionDto[]
}
