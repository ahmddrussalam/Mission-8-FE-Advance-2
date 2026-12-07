import { useEffect, useState } from 'react'
import Button from '../button.jsx'
import CategoryTabs from './categoryTabs.jsx'
import ConfirmDeleteModal from './confirmDeleteModal.jsx'
import CourseFormModal from './courseFormModal.jsx'
import ListView from './listView.jsx'
import ApiState from '../apiState.jsx'
import useCourses from '../../hooks/useCourses.js'

export default function CourseSection({ id, title, subtitle, categories }) {
  const { isLoading, error, saving, fetchCourses, addCourse, updateCourse, deleteCourse } = useCourses()
  const [activeCategory, setActiveCategory] = useState(categories[0])
  // null = form tertutup, { course: null } = tambah, { course } = edit
  const [form, setForm] = useState(null)
  const [courseToDelete, setCourseToDelete] = useState(null)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(null), 3000)
    return () => clearTimeout(timer)
  }, [toast])

  const closeForm = () => setForm(null)
  const closeDelete = () => setCourseToDelete(null)

  const handleSubmit = async (course) => {
    try {
      if (form?.course) {
        await updateCourse(course)
        setToast({ type: 'success', message: `Kelas "${course.title}" berhasil diperbarui` })
      } else {
        await addCourse(course)
        if (activeCategory !== categories[0] && activeCategory !== course.category) setActiveCategory(categories[0])
        setToast({ type: 'success', message: `Kelas "${course.title}" berhasil ditambahkan` })
      }
      closeForm()
    } catch (err) {
      setToast({ type: 'danger', message: `Gagal menyimpan: ${err.message}` })
    }
  }

  const handleConfirmDelete = async () => {
    try {
      await deleteCourse(courseToDelete.id)
      setToast({ type: 'danger', message: `Kelas "${courseToDelete.title}" telah dihapus` })
      closeDelete()
    } catch (err) {
      setToast({ type: 'danger', message: `Gagal menghapus: ${err.message}` })
    }
  }

  return (
    <section className="courses" id={id}>
      <div className="courses__header">
        <div className="section-heading">
          <h2 className="section-heading__title">{title}</h2>
          <p className="section-heading__subtitle">{subtitle}</p>
        </div>
        <Button className="courses__add" onClick={() => setForm({ course: null })}>
          <span aria-hidden="true">+</span> Tambah Kelas
        </Button>
      </div>

      <CategoryTabs categories={categories} activeCategory={activeCategory} onChange={setActiveCategory} />

      {isLoading || error ? (
        <ApiState isLoading={isLoading} error={error} onRetry={fetchCourses} />
      ) : (
        <ListView
          category={activeCategory}
          allLabel={categories[0]}
          onEdit={(course) => setForm({ course })}
          onDelete={setCourseToDelete}
          emptyState={
            <div className="courses__empty">
              <p>Belum ada kelas di kategori ini.</p>
              <Button variant="secondary" onClick={() => setForm({ course: null })}>
                Tambah Kelas Pertama
              </Button>
            </div>
          }
        />
      )}

      {form && <CourseFormModal course={form.course} saving={saving} onSubmit={handleSubmit} onClose={closeForm} />}
      {courseToDelete && (
        <ConfirmDeleteModal course={courseToDelete} saving={saving} onConfirm={handleConfirmDelete} onClose={closeDelete} />
      )}
      {toast && (
        <div className={`toast toast--${toast.type}`} role="status">
          {toast.message}
        </div>
      )}
    </section>
  )
}
