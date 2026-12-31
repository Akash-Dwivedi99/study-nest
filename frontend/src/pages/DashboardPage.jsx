import { Link } from 'react-router-dom'

const studyRooms = [
  { name: 'Library Room', people: '4 buddies studying' },
  { name: 'Night Owls', people: '7 buddies studying' },
  { name: 'Exam Sprint', people: '3 buddies studying' },
]

const studyMinutes = [30, 45, 25, 60, 40, 75, 20]
const weekdays = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

function DashboardPage() {
  return (
    <main className="dashboard-page">
      <header className="dashboard-heading">
        <div>
          <p className="eyebrow">Your little corner</p>
          <h1>Welcome back, student.</h1>
          <p>Ready for a good study session?</p>
        </div>

        <Link className="lamp-button" to="/rooms">
          Find a room <span aria-hidden="true">↗</span>
        </Link>
      </header>

      <section className="dashboard-stats" aria-label="Your study stats">
        <article className="dashboard-card">
          <span>Study time today</span>
          <strong>48 min</strong>
          <small>A lovely start</small>
        </article>
        <article className="dashboard-card">
          <span>Current streak</span>
          <strong>5 days</strong>
          <small>Keep showing up</small>
        </article>
        <article className="dashboard-card">
          <span>Rooms visited</span>
          <strong>24</strong>
          <small>Good company found</small>
        </article>
      </section>

      <div className="dashboard-columns">
        <section className="dashboard-card">
          <div className="dashboard-section-heading">
            <div>
              <p className="eyebrow">A seat saved for you</p>
              <h2>Your study rooms</h2>
            </div>
            <Link to="/rooms">See all rooms ↗</Link>
          </div>

          <div className="dashboard-room-list">
            {studyRooms.map((room) => (
              <article className="dashboard-room" key={room.name}>
                <span className="room-light" aria-hidden="true" />
                <div>
                  <h3>{room.name}</h3>
                  <p>{room.people}</p>
                </div>
                <Link to="/rooms" aria-label={`Visit ${room.name}`}>Join</Link>
              </article>
            ))}
          </div>
        </section>

        <section className="dashboard-card">
          <div className="dashboard-section-heading">
            <div>
              <p className="eyebrow">Little by little</p>
              <h2>This week</h2>
            </div>
            <span className="chart-caption">Minutes focused</span>
          </div>

          <div className="study-chart" aria-label="Study minutes for each day this week">
            {studyMinutes.map((minutes, index) => (
              <div className="study-chart-day" key={`${weekdays[index]}-${index}`}>
                <div className="study-chart-track">
                  <span style={{ height: `${minutes}%` }} />
                </div>
                <small>{weekdays[index]}</small>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="dashboard-card dashboard-note">
        <span className="note-spark" aria-hidden="true">✳</span>
        <div>
          <h2>You’re doing just fine.</h2>
          <p>Take it one page, one problem, one session at a time.</p>
        </div>
      </section>
    </main>
  )
}

export default DashboardPage