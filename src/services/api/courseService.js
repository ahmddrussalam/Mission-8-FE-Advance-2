import apiClient from './client.js'
import { courseImages, instructorAvatars } from '../../data/courses.jsx'

const ENDPOINT = '/courses'

// Gambar ada di file lokal, jadi API hanya menyimpan nomornya (imageIndex).
const pickIndex = (index) => (Number.isInteger(index) && index >= 0 && index < courseImages.length ? index : 0)

// Data dari API (datar) -> bentuk course yang dipakai komponen
export const toCourse = (item) => {
  const index = pickIndex(item.imageIndex)
  return {
    id: item.id,
    title: item.title,
    description: item.description,
    category: item.category,
    image: courseImages[index],
    instructor: {
      name: item.instructorName,
      role: item.instructorRole,
      company: item.instructorCompany,
      avatar: instructorAvatars[index],
    },
    rating: Number(item.rating),
    reviews: Number(item.reviews),
    price: Number(item.price),
    durationHours: Number(item.durationHours),
  }
}

// Course dari form -> body yang dikirim ke API
export const toPayload = (course) => ({
  title: course.title,
  description: course.description,
  category: course.category,
  imageIndex: pickIndex(courseImages.indexOf(course.image)),
  instructorName: course.instructor.name,
  instructorRole: course.instructor.role,
  instructorCompany: course.instructor.company,
  rating: course.rating,
  reviews: course.reviews,
  price: course.price,
  durationHours: course.durationHours,
})

// GET semua kelas
export const getCourses = async () => (await apiClient.get(ENDPOINT)).map(toCourse)

// GET satu kelas
export const getCourse = async (id) => toCourse(await apiClient.get(`${ENDPOINT}/${id}`))

// ADD kelas baru
export const createCourse = async (course) => toCourse(await apiClient.post(ENDPOINT, toPayload(course)))

// UPDATE kelas
export const updateCourse = async (course) => toCourse(await apiClient.put(`${ENDPOINT}/${course.id}`, toPayload(course)))

// DELETE kelas
export const deleteCourse = async (id) => {
  await apiClient.delete(`${ENDPOINT}/${id}`)
  return id
}
