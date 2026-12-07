import { useSelector } from 'react-redux'
import CourseCard from '../courseCard.jsx'

// Daftar kelas, data diambil dari state Redux
export default function ListView({ category, allLabel, onEdit, onDelete, emptyState }) {
  const courses = useSelector((state) => state.courses.courses)
  const visibleCourses = category === allLabel ? courses : courses.filter((course) => course.category === category)

  if (!visibleCourses.length) return emptyState

  return (
    <>
      <p className="courses__count">
        Menampilkan <strong>{visibleCourses.length}</strong> dari {courses.length} kelas
      </p>
      <div className="course-grid">
        {visibleCourses.map((course) => (
          <CourseCard key={course.id} course={course} onEdit={() => onEdit(course)} onDelete={() => onDelete(course)} />
        ))}
      </div>
    </>
  )
}
