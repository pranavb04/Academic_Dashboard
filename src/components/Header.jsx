function Header() {
  return (
    <header className="header">
      <div className="header-copy">
        <p className="eyebrow">Academic Dashboard</p>
        <h1>Student performance insights</h1>
        <p>Monitor grades, course progress, and academic engagement across the campus.</p>
      </div>
      <div className="header-stats">
        <div className="header-card">
          <span>120</span>
          <p>Students</p>
        </div>
        <div className="header-card">
          <span>18</span>
          <p>Courses</p>
        </div>
        <div className="header-card">
          <span>92%</span>
          <p>Average grade</p>
        </div>
      </div>
    </header>
  )
}

export default Header
