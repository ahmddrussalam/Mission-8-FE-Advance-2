# Mission 8 FE Advance 2 - VideoBelajar + Redux (ReactJS)

Ahmad Darussalam | No. Absen 20005

Lanjutan Mission 7: data kelas dari **MockAPI** sekarang disimpan di state global **Redux Toolkit**, lalu ditampilkan dan dikelola (tambah, ubah, hapus) dari state tersebut.

- Live: https://mission-8-fe-advance-2.vercel.app
- Halaman CRUD: Beranda (`/home`), setelah klik **Masuk** di halaman Login

## Teknologi

- React 19 + Vite, React Router DOM
- Redux Toolkit + React Redux (state management)
- Axios (instance + interceptor)
- MockAPI sebagai fake REST API

## Step 3 - State Management

```
src/
  store/redux/
    store.js          # configureStore, daftar reducer
    courseSlice.js    # initial state, reducer setCourses, thunk get/add/edit/delete
  main.jsx            # <Provider store={store}> di root aplikasi
```

- Initial state: `courses: []` (array kosong), diisi data dari API.
- Reducer `setCourses` menyimpan data hasil API ke state global.
- Thunk `fetchCourses`, `addCourse`, `updateCourse`, `deleteCourse` memanggil fungsi di `services/api`.

## Step 4 - Integrasi API ke Tampilan

```
src/
  services/api/
    client.js         # axios instance, baseURL dari .env
    courseService.js  # request ke endpoint /courses
    index.js          # getData, addData, editData, deleteData
  hooks/useCourses.js             # useSelector + useDispatch
  components/home/listView.jsx    # daftar kelas dari state Redux (useSelector)
  components/home/courseSection.jsx  # form tambah/ubah + konfirmasi hapus
```

| Operasi | Fungsi API | Method | Endpoint |
|---|---|---|---|
| Ambil semua kelas | `getData` | GET | `/courses` |
| Tambah kelas | `addData` | POST | `/courses` |
| Ubah kelas | `editData` | PUT | `/courses/:id` |
| Hapus kelas | `deleteData` | DELETE | `/courses/:id` |

## Menjalankan

```bash
npm install
cp .env.example .env   # isi VITE_API_BASE_URL
npm run dev
```

`npm run seed` mengisi 9 kelas awal kalau resource MockAPI masih kosong.
