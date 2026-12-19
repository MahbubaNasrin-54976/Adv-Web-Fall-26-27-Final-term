export default function LoadingSpinner() {
  return (
    <div className="loading-state" role="status" aria-live="polite">
      <span className="loading-spinner" aria-hidden="true" />
      <span>Loading students...</span>
    </div>
  )
}

Object.assign(LoadingSpinner, { propTypes: {} })
