import { useCallback, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addCourse, deleteCourse, fetchCourses, updateCourse } from '../store/redux/courseSlice.js'

// Ambil data kelas dari Redux, fetch ke API kalau belum pernah
export default function useCourses() {
  const dispatch = useDispatch()
  const { courses, status, error, saving } = useSelector((state) => state.courses)

  useEffect(() => {
    if (status === 'idle') dispatch(fetchCourses())
  }, [status, dispatch])

  const findCourse = useCallback((id) => courses.find((course) => String(course.id) === String(id)), [courses])

  return {
    courses,
    status,
    error,
    saving,
    isLoading: status === 'idle' || status === 'loading',
    findCourse,
    fetchCourses: () => dispatch(fetchCourses()),
    addCourse: (course) => dispatch(addCourse(course)).unwrap(),
    updateCourse: (course) => dispatch(updateCourse(course)).unwrap(),
    deleteCourse: (id) => dispatch(deleteCourse(id)).unwrap(),
  }
}
