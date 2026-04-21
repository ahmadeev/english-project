export type ViewerRole = 'engineering_manager' | 'team_lead' | 'team_member'

export type RestrictedAction =
  | 'export_csv'
  | 'export_json'
  | 'report_any_member'

export interface ViewerContext {
  role: ViewerRole
  availableRoles: ViewerRole[]
  accessibleTeamIds: string[]
  restrictedActions: RestrictedAction[]
  accessNotice: string
}
