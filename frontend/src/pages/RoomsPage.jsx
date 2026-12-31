const studyBuddies = [
  { initials: 'AP', name: 'Aarav Patel (you)', activity: 'Focusing' },
  { initials: 'MC', name: 'Maya Chen', activity: 'Solving problems' },
  { initials: 'SR', name: 'Sofia Reyes', activity: 'Reviewing notes' },
  { initials: 'JK', name: 'Jordan Kim', activity: 'Reading' },
]

function RoomsPage() {
  return (
    <main className="study-room-page">
      <section className="study-room-heading">
        <div>
          <p className="eyebrow">Virtual Study Room</p>
          <h1>DSA Preparation Room</h1>
          <p>Study together and stay focused.</p>
        </div>
        <div className="room-actions">
          <span>● 4 participants in room</span>
          <button type="button" className="outline-button">Leave Room</button>
        </div>
      </section>

      <div className="study-room-layout">
        <div className="study-room-main">
          <section className="room-panel">
            <div className="panel-heading">
              <h2>Pomodoro timer</h2>
              <span className="status-badge">● Shared timer active</span>
            </div>
            <div className="timer-box">
              <p>Focus Session</p>
              <strong>25:00</strong>
              <div className="timer-actions">
                <button type="button" className="dark-button">Start</button>
                <button type="button" className="outline-button">Pause</button>
                <button type="button" className="outline-button">Reset</button>
              </div>
            </div>
          </section>

          <section className="room-panel">
            <div className="panel-heading">
              <div>
                <h2>Notes &amp; resources</h2>
                <p>Shared study materials for this room.</p>
              </div>
              <button type="button" className="outline-button">＋ Add Resource</button>
            </div>
            <div className="resource-list">
              <article className="resource-item">
                <span className="file-badge">DOC</span>
                <div><strong>DSA problem set</strong><small>Shared document</small></div>
              </article>
              <article className="resource-item">
                <span className="file-badge">PDF</span>
                <div><strong>Sorting algorithms notes</strong><small>Shared PDF</small></div>
              </article>
            </div>
          </section>
        </div>

        <aside className="study-room-sidebar">
          <section className="room-panel">
            <div className="panel-heading">
              <h2>Study Buddies</h2>
              <span>4 online</span>
            </div>
            <div className="buddy-list">
              {studyBuddies.map((buddy) => (
                <article className="buddy-item" key={buddy.name}>
                  <span className="buddy-avatar">{buddy.initials}</span>
                  <div className="buddy-info">
                    <strong>{buddy.name}</strong>
                    <small>● Online</small>
                  </div>
                  <span className="activity-badge">{buddy.activity}</span>
                </article>
              ))}
            </div>
          </section>

          <section className="room-panel">
            <h2>Study session information</h2>
            <div className="session-row"><span>Session progress</span><strong>Focus round 1 of 4</strong></div>
            <div className="progress-track"><span /></div>
            <div className="session-stats">
              <p>Focus duration<strong>25 min</strong></p>
              <p>Break duration<strong>5 min</strong></p>
            </div>
            <div className="session-row next-break"><span>Next break</span><strong>In 25 min</strong></div>
          </section>
        </aside>
      </div>
    </main>
  )
}

export default RoomsPage