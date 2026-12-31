import { Link } from 'react-router-dom'
import heroImage from '../assets/hero-study-room.png' 

function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-dot" /> Your coziest corner of campus</p>
        <h1>Make room for<br /><em>good things.</em></h1>
        <p className="hero-description">A little company can go a long way. Find your people, settle in, and make today count.</p>
        <Link className="lamp-button" to="/rooms">Join a Room <span aria-hidden="true">↗</span></Link>
        <p className="hero-tagline">Buddy. Focus. Flourish.</p>
      </div>
      <img className="hero-image" src={heroImage}alt="Student studying at a desk in a cozy room at night"/>
    </section>
  )
}

export default Hero
