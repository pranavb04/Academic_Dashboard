import StudentCard from "./StudentCard"

function StudentList({ students, showStudents }) {
  return (
    <section className="student-list">
      <div className="student-list-header">
        <div>
          <h2>Student Records</h2>
          <p>{students.length} enrolled students</p>
        </div>
        <div className="list-pill">Active</div>
      </div>
      {showStudents ? (
        <div className="student-grid">
          {students.map((student) => (
            <StudentCard key={student.id} student={student} />
          ))}
        </div>
      ) : (
        <p className="hidden-message">Student section is hidden.</p>
      )}
    </section>
  )
}

export default StudentList
