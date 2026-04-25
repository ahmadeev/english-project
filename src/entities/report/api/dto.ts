import type { ReportCategory, ReportStatus } from '../model/types.ts'

export interface ReportMemberDto {
  id: string
  name: string
  role: string
}

export interface ReportTeamDto {
  id: string
  name: string
  avatar: string
}

export interface ReportListItemDto {
  id: string
  member: ReportMemberDto
  team: ReportTeamDto
  category: ReportCategory
  description: string
  anonymous: boolean
  status: ReportStatus
  sent_at: string
  viewed_at?: string
}

export interface ReportListResponseDto {
  items: ReportListItemDto[]
  page: number
  page_size: number
  total: number
}
