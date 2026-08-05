function StudentCard({ student }) {
  return (
    <article className="student-card">
      <div className="card-header">
        <h3>{student.name}</h3>
        <span className="grade-badge">{student.grade}</span>
      </div>
      <p className="student-meta">
        <strong>Age:</strong> {student.age}
      </p>
      <p className="student-meta">
        <strong>Course:</strong> {student.course}
      </p>
    </article>
  )
}

export default StudentCard
