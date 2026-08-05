import "./App.css"
import Header from "./components/Header"
import Sidebar from "./components/Sidebar"
import StudentList from "./components/StudentList"
import Footer from "./components/Footer"

function App() {
  const students = [
    {
      id: 1,
      name: "Pranav Bahety",
      age: 20,
      course: "Computer Science Engineering",
      grade: "A",
    },
    {
      id: 2,
      name: "Daksh Agrawal",
      age: 21,
      course: "Electronics Engineering",
      grade: "B+",
    },
    {
      id: 3,
      name: "Anuj Kumar",
      age: 19,
      course: "Information Technology",
      grade: "A+",
    },
  ]

  const showStudents = true

  return (
    <div className="app-layout">
      <Header />
      <div className="main-content">
        <Sidebar />
        <StudentList students={students} showStudents={showStudents} />
      </div>
      <Footer />
    </div>
  )
}

export default App
