import type { ViewerContextDto, ViewerRoleDto } from './dto.ts'
import type { ViewerContext, ViewerRole } from '../model/types.ts'

export function mapViewerContextDto(dto: ViewerContextDto): ViewerContext {
  return {
    role: dto.role,
    availableRoles: dto.available_roles,
    accessibleTeamIds: dto.accessible_team_ids,
    restrictedActions: dto.restricted_actions,
    accessNotice: dto.access_notice,
  }
}

export function mapViewerRoleToDto(role: ViewerRole): ViewerRoleDto {
  return role
}
