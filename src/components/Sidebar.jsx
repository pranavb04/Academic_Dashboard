function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-panel">
        <h3>Menu</h3>
        <nav>
          <ul className="sidebar-nav">
            <li className="active">Home</li>
            <li>Students</li>
            <li>Courses</li>
            <li>Settings</li>
          </ul>
        </nav>
      </div>
      <div className="sidebar-panel">
        <h4>Quick links</h4>
        <ul className="sidebar-links">
          <li>New admission</li>
          <li>Grade summary</li>
          <li>Attendance</li>
        </ul>
      </div>
    </aside>
  )
}

export default Sidebar
