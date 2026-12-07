import { createCourse, deleteCourse, getCourses, updateCourse } from './courseService.js'

export { default as apiClient } from './client.js'
export * as courseService from './courseService.js'

// Fungsi API yang dipakai Redux
export const getData = getCourses
export const addData = createCourse
export const editData = updateCourse
export const deleteData = deleteCourse
