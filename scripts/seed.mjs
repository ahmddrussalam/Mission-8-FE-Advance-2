// Isi 9 kelas awal ke MockAPI (sekali jalan): npm run seed
// Kalau resource sudah ada isinya, script berhenti supaya tidak dobel.
import { readFileSync } from 'node:fs'

const env = readFileSync(new URL('../.env', import.meta.url), 'utf8')
const baseUrl = env.match(/^VITE_API_BASE_URL=(.+)$/m)?.[1].trim()
if (!baseUrl) throw new Error('VITE_API_BASE_URL belum diisi di .env')

const categories = ['Pemasaran', 'Desain', 'Pengembangan Diri', 'Bisnis']
const durations = [3, 5, 9, 6, 3, 10, 7, 4, 8]

const url = `${baseUrl}/courses`
const existing = await (await fetch(url)).json()
if (Array.isArray(existing) && existing.length) {
  console.log(`Sudah ada ${existing.length} kelas, seed dilewati.`)
  process.exit(0)
}

for (let index = 0; index < 9; index += 1) {
  const body = {
    title: 'Big 4 Auditor Financial Analyst',
    description: 'Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik',
    category: categories[index % categories.length],
    imageIndex: index,
    instructorName: 'Jenna Ortega',
    instructorRole: 'Senior Accountant',
    instructorCompany: 'Gojek',
    rating: 3.5,
    reviews: 86,
    price: index === 1 ? 100000 : 300000,
    durationHours: durations[index],
  }
  const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
  console.log(`Kelas ${index + 1}: ${res.status}`)
}
