import Button from '../button.jsx'
import Modal from '../modal.jsx'

export default function ConfirmDeleteModal({ course, saving, onConfirm, onClose }) {
  return (
    <Modal title="Hapus Kelas?" onClose={onClose} size="sm">
      <div className="confirm-delete">
        <img className="confirm-delete__image" src={course.image} alt="" />
        <p>
          Kelas <strong>{course.title}</strong> oleh {course.instructor.name} akan dihapus dari daftar. Tindakan ini
          tidak bisa dibatalkan.
        </p>
      </div>
      <div className="modal__actions">
        <Button variant="outline" onClick={onClose} disabled={saving}>
          Batal
        </Button>
        <Button variant="danger" onClick={onConfirm} disabled={saving}>
          {saving ? 'Menghapus...' : 'Ya, Hapus'}
        </Button>
      </div>
    </Modal>
  )
}
