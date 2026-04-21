import { useViewerContextQuery, useUpdateViewerContextMutation } from '../../../entities/viewer/api/queries.ts'
import { ROLE_LABELS } from '../../../entities/viewer/lib/roleLabels.ts'
import { Card } from '../../../shared/ui/Card/Card.tsx'
import { Select } from '../../../shared/ui/Select/Select.tsx'
import './RoleScopePanel.css'

export function RoleScopePanel() {
  const viewerContextQuery = useViewerContextQuery()
  const updateViewerContextMutation = useUpdateViewerContextMutation()

  if (!viewerContextQuery.data) {
    return (
      <Card className="role-scope-panel">
        <p className="role-scope-panel__eyebrow">Access</p>
        <strong className="role-scope-panel__title">Loading role preview...</strong>
      </Card>
    )
  }

  return (
    <Card className="role-scope-panel">
      <p className="role-scope-panel__eyebrow">Access</p>
      <strong className="role-scope-panel__title">Role preview</strong>
      <Select
        disabled={updateViewerContextMutation.isPending}
        onChange={(event) => {
          void updateViewerContextMutation
            .mutateAsync(event.target.value as keyof typeof ROLE_LABELS)
            .catch(() => undefined)
        }}
        options={viewerContextQuery.data.availableRoles.map((role) => ({
          label: ROLE_LABELS[role],
          value: role,
        }))}
        size="sm"
        value={viewerContextQuery.data.role}
      />
      <p className="role-scope-panel__note">{viewerContextQuery.data.accessNotice}</p>
    </Card>
  )
}
