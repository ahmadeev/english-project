import { useEffect, useState } from 'react'
import { ApiError } from '../../../shared/api/ApiError.ts'
import { Button } from '../../../shared/ui/Button/Button.tsx'
import { Dialog } from '../../../shared/ui/Dialog/Dialog.tsx'
import { Field } from '../../../shared/ui/Field/Field.tsx'
import { Select } from '../../../shared/ui/Select/Select.tsx'
import { useMemberOptionsQuery } from '../../../entities/member/api/queries.ts'
import { useReportIssueMutation } from '../api/mutation.ts'
import './ReportIssueDialog.css'

const ISSUE_CATEGORY_OPTIONS = [
  { label: 'Review delay', value: 'review_delay' },
  { label: 'Oversized PR', value: 'oversized_pr' },
  { label: 'Low commit activity', value: 'low_commit_activity' },
  { label: 'Collaboration risk', value: 'collaboration_risk' },
] as const

interface ReportIssueDialogProps {
  teamId: string
  defaultMemberId?: string
  isOpen: boolean
  onClose: () => void
}

export function ReportIssueDialog({
  defaultMemberId,
  isOpen,
  onClose,
  teamId,
}: ReportIssueDialogProps) {
  const memberOptionsQuery = useMemberOptionsQuery({ teamId })
  const reportIssueMutation = useReportIssueMutation()
  const [memberId, setMemberId] = useState(defaultMemberId ?? 'all')
  const [category, setCategory] = useState<(typeof ISSUE_CATEGORY_OPTIONS)[number]['value']>('review_delay')
  const [description, setDescription] = useState('')
  const [anonymous, setAnonymous] = useState(true)
  const [confirmationMessage, setConfirmationMessage] = useState('')

  useEffect(() => {
    if (!isOpen) {
      return
    }

    setMemberId(defaultMemberId ?? 'all')
    setCategory('review_delay')
    setDescription('')
    setAnonymous(true)
    setConfirmationMessage('')
  }, [defaultMemberId, isOpen])

  const mutationError =
    reportIssueMutation.error instanceof ApiError
      ? reportIssueMutation.error.message
      : ''

  return (
    <Dialog
      description="Reports are anonymous by default in MVP and go through the mock API contract."
      isOpen={isOpen}
      onClose={onClose}
      title="Report issue"
    >
      <form
        className="report-issue-dialog"
        onSubmit={(event) => {
          event.preventDefault()

          if (memberId === 'all') {
            return
          }

          void reportIssueMutation
            .mutateAsync({
              teamId,
              memberId,
              category,
              description,
              anonymous,
            })
            .then((result) => {
              setConfirmationMessage(`Issue ${result.reportId} submitted.`)
            })
            .catch(() => undefined)
        }}
      >
        <Field label="Member">
          <Select
            onChange={(event) => {
              setMemberId(event.target.value)
            }}
            options={[
              { label: 'Select member', value: 'all' },
              ...((memberOptionsQuery.data ?? []).map((member) => ({
                label: member.name,
                value: member.id,
              })) ?? []),
            ]}
            value={memberId}
          />
        </Field>

        <Field label="Category">
          <Select
            onChange={(event) => {
              setCategory(
                event.target.value as (typeof ISSUE_CATEGORY_OPTIONS)[number]['value'],
              )
            }}
            options={ISSUE_CATEGORY_OPTIONS.map((option) => ({
              label: option.label,
              value: option.value,
            }))}
            value={category}
          />
        </Field>

        <Field label="Description" hint="Be specific about the weekly signal you are raising.">
          <textarea
            className="report-issue-dialog__textarea"
            onChange={(event) => {
              setDescription(event.target.value)
            }}
            rows={5}
            value={description}
          />
        </Field>

        <label className="report-issue-dialog__checkbox">
          <input
            checked={anonymous}
            onChange={(event) => {
              setAnonymous(event.target.checked)
            }}
            type="checkbox"
          />
          <span>Submit anonymously</span>
        </label>

        {confirmationMessage ? (
          <p className="report-issue-dialog__success">{confirmationMessage}</p>
        ) : null}
        {mutationError ? (
          <p className="report-issue-dialog__error">{mutationError}</p>
        ) : null}

        <div className="report-issue-dialog__actions">
          <Button onClick={onClose} tone="neutral" type="button" variant="ghost">
            Cancel
          </Button>
          <Button
            loading={reportIssueMutation.isPending}
            type="submit"
            variant="solid"
          >
            Submit issue
          </Button>
        </div>
      </form>
    </Dialog>
  )
}
