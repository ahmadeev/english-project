import { RoleScopePanel } from '../../access-scope/ui/RoleScopePanel.tsx'
import { PerformanceModeToggle } from '../../performance-mode/ui/PerformanceModeToggle.tsx'
import { Card } from '../../../shared/ui/Card/Card.tsx'
import { Dialog } from '../../../shared/ui/Dialog/Dialog.tsx'
import './SystemSettingsDialog.css'

interface SystemSettingsDialogProps {
  isOpen: boolean
  onClose: () => void
}

export function SystemSettingsDialog({
  isOpen,
  onClose,
}: SystemSettingsDialogProps) {
  return (
    <Dialog
      description="Secondary controls and MVP notes live here so the main workspace stays focused on analytics."
      isOpen={isOpen}
      onClose={onClose}
      title="Workspace settings"
    >
      <div className="system-settings-dialog">
        <section className="system-settings-dialog__section">
          <div className="system-settings-dialog__section-header">
            <p className="system-settings-dialog__eyebrow">Controls</p>
            <h3 className="system-settings-dialog__title">Runtime behavior</h3>
          </div>

          <div className="system-settings-dialog__controls">
            <Card className="system-settings-dialog__control-card" tone="tinted">
              <p className="system-settings-dialog__label">Rendering mode</p>
              <p className="system-settings-dialog__copy">
                Use a lighter rendering profile when you want reduced UI load.
              </p>
              <PerformanceModeToggle />
            </Card>
            <RoleScopePanel />
          </div>
        </section>

        <section className="system-settings-dialog__section">
          <div className="system-settings-dialog__section-header">
            <p className="system-settings-dialog__eyebrow">Notes</p>
            <h3 className="system-settings-dialog__title">Current MVP assumptions</h3>
          </div>

          <Card className="system-settings-dialog__notes" tone="tinted">
            <div className="system-settings-dialog__note-row">
              <span>Default time window</span>
              <strong>Last 7 days</strong>
            </div>
            <div className="system-settings-dialog__note-row">
              <span>Role-aware access</span>
              <strong>Stubbed for preview</strong>
            </div>
            <p className="system-settings-dialog__copy">
              Real authentication and production permission rules are intentionally
              outside the current MVP scope.
            </p>
          </Card>
        </section>
      </div>
    </Dialog>
  )
}
