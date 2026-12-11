import { CheckCircle2, Info, X } from 'lucide-react'

export default function ResumeStatusToast({ status, onDismiss }) {
  if (!status) return null

  const isSuccess = status.ok

  return (
    <div
      className={`toast-banner ${isSuccess ? 'toast-banner--success' : 'toast-banner--info'}`}
      role="status"
      aria-live="polite"
    >
      {isSuccess ? (
        <CheckCircle2 size={20} color="#4ade80" aria-hidden="true" style={{ flexShrink: 0, marginTop: 2 }} />
      ) : (
        <Info size={20} color="#FF7A1A" aria-hidden="true" style={{ flexShrink: 0, marginTop: 2 }} />
      )}
      <div className="toast-body">
        <strong>{isSuccess ? 'Resume Ready' : 'Resume Placeholder Configuration'}</strong>
        <span>{status.message}</span>
      </div>
      <button type="button" className="modal-close-btn" onClick={onDismiss} aria-label="Dismiss notification">
        <X size={16} aria-hidden="true" />
      </button>
    </div>
  )
}
