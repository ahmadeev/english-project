import type { ReportListItemDto, ReportListResponseDto } from './dto.ts'
import type { ReportListItem, ReportListResponse } from '../model/types.ts'

export function mapReportListItemDto(dto: ReportListItemDto): ReportListItem {
  return {
    id: dto.id,
    member: {
      id: dto.member.id,
      name: dto.member.name,
      role: dto.member.role,
    },
    team: {
      id: dto.team.id,
      name: dto.team.name,
      avatar: dto.team.avatar,
    },
    category: dto.category,
    description: dto.description,
    anonymous: dto.anonymous,
    status: dto.status,
    sentAt: dto.sent_at,
    viewedAt: dto.viewed_at,
  }
}

export function mapReportListResponseDto(
  dto: ReportListResponseDto,
): ReportListResponse {
  return {
    items: dto.items.map(mapReportListItemDto),
    page: dto.page,
    pageSize: dto.page_size,
    total: dto.total,
  }
}
