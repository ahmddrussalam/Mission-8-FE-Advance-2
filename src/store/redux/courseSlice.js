import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { addData, deleteData, editData, getData } from '../../services/api/index.js'

const initialState = {
  courses: [], // diisi data dari API
  status: 'idle', // idle | loading | success | error
  error: null,
  saving: false,
}

export const fetchCourses = createAsyncThunk('courses/fetch', () => getData())
export const addCourse = createAsyncThunk('courses/add', (course) => addData(course))
export const updateCourse = createAsyncThunk('courses/update', (course) => editData(course))
export const deleteCourse = createAsyncThunk('courses/delete', (id) => deleteData(id))

const courseSlice = createSlice({
  name: 'courses',
  initialState,
  reducers: {
    // simpan data hasil API ke state global
    setCourses(state, action) {
      state.courses = action.payload
      state.status = 'success'
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCourses.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchCourses.fulfilled, (state, action) => {
        courseSlice.caseReducers.setCourses(state, { payload: [...action.payload].reverse() })
      })
      .addCase(fetchCourses.rejected, (state, action) => {
        state.status = 'error'
        state.error = action.error.message
      })
      .addCase(addCourse.fulfilled, (state, action) => {
        state.courses.unshift(action.payload)
      })
      .addCase(updateCourse.fulfilled, (state, action) => {
        const index = state.courses.findIndex((item) => item.id === action.payload.id)
        if (index !== -1) state.courses[index] = action.payload
      })
      .addCase(deleteCourse.fulfilled, (state, action) => {
        state.courses = state.courses.filter((item) => item.id !== action.payload)
      })
      .addMatcher(
        (action) => /^courses\/(add|update|delete)\/pending$/.test(action.type),
        (state) => {
          state.saving = true
        },
      )
      .addMatcher(
        (action) => /^courses\/(add|update|delete)\/(fulfilled|rejected)$/.test(action.type),
        (state) => {
          state.saving = false
        },
      )
  },
})

export const { setCourses } = courseSlice.actions
export default courseSlice.reducer
