import Button from './button.jsx'

// Tampilan saat data API sedang dimuat atau gagal dimuat
export default function ApiState({ isLoading, error, onRetry }) {
  if (isLoading) {
    return (
      <div className="api-state" role="status">
        <span className="api-state__spinner" aria-hidden="true" />
        <p>Memuat data kelas...</p>
      </div>
    )
  }
  if (error) {
    return (
      <div className="api-state api-state--error" role="alert">
        <p>{error}</p>
        {onRetry && (
          <Button variant="secondary" onClick={onRetry}>
            Coba Lagi
          </Button>
        )}
      </div>
    )
  }
  return null
}
