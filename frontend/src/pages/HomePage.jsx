import Card from '../components/Card.jsx'
import Hero from '../components/Hero.jsx'

const studyRooms = [
  { title: 'Library Room', description: 'Quiet company and a table by the window.', image: 'library-art' },
  { title: 'Night Owls', description: 'For the late thinkers and one-more-page people.', image: 'night-art' },
  { title: 'Exam Sprint', description: 'Short, focused sessions with a little momentum.', image: 'sprint-art' },
]

function HomePage() {
  return (
    <main>
      <Hero />
      <section className="rooms-section">
        <div className="section-heading">
          <div><p className="eyebrow">A seat saved for you</p><h2>Find your kind of focus.</h2></div>
          <p>Different moods, different rooms.<br />There’s a place for the way you work.</p>
        </div>
        <div className="room-grid">
          {studyRooms.map((studyRoom) => <Card key={studyRoom.title} {...studyRoom} />)}
        </div>
      </section>
      <section className="closing-note"><span aria-hidden="true">✳</span><p>Show up as you are. Leave a little more proud.</p></section>
    </main>
  )
}

export default HomePage
