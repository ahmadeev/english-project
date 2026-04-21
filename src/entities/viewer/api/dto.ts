export type ViewerRoleDto =
  | 'engineering_manager'
  | 'team_lead'
  | 'team_member'

export type RestrictedActionDto =
  | 'export_csv'
  | 'export_json'
  | 'report_any_member'

export interface ViewerContextDto {
  role: ViewerRoleDto
  available_roles: ViewerRoleDto[]
  accessible_team_ids: string[]
  restricted_actions: RestrictedActionDto[]
  access_notice: string
}

export interface UpdateViewerContextDto {
  role: ViewerRoleDto
}
