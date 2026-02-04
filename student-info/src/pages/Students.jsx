import { useEffect, useState } from 'react'
import StudentComponent from '../components/StudentComponent'
import './Students.css'

export default function Students() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const COURSES = ['Computer Science', 'Information Tech', 'Engineering', 'Design', 'Business']

  const fetchStudents = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('https://randomuser.me/api/?results=12')
      if (!res.ok) throw new Error('Network response was not ok')
      const data = await res.json()
      const mapped = (data.results || []).map((u, i) => ({
        id: u.login?.uuid || i,
        name: `${u.name?.first ?? ''} ${u.name?.last ?? ''}`.trim() || 'Unknown',
        course: COURSES[i % COURSES.length],
        year: 1 + (i % 4),
        picture: u.picture?.medium ?? u.picture?.thumbnail ?? null,
      }))
      setStudents(mapped)
    } catch (err) {
      setError(err.message || 'Failed to fetch')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStudents()
  }, [])

  return (
    <section className="students-page">
      <h2>Students</h2>
      <div className="students-toolbar">
        <button onClick={fetchStudents}>Refresh</button>
      </div>
      {loading && <p className="loading">Loading students...</p>}
      {error && <p className="error">Error: {error}</p>}
      {!loading && !error && (
        <div className="students-grid">
          {students.map((s) => (
            <StudentComponent
              key={s.id}
              name={s.name}
              course={s.course}
              year={s.year}
              picture={s.picture}
            />
          ))}
        </div>
      )}
    </section>
  )
}
