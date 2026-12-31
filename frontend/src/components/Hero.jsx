import { Link } from 'react-router-dom'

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
      <div className="reading-nook" role="img" aria-label="An inviting evening study nook with books and warm lamplight">
        <div className="nook-window"><span className="window-moon" /><span className="window-star star-one">✦</span><span className="window-star star-two">·</span></div>
        <div className="nook-shelf"><span /><span /><span /><span /><span /></div>
        <div className="nook-lamp"><span className="lamp-glow" /><span className="lamp-shade" /><span className="lamp-stem" /><span className="lamp-base" /></div>
        <div className="nook-books"><span /><span /><span /></div>
        <div className="nook-desk" />
        <div className="nook-note"><span>little by little</span><span>✦</span></div>
      </div>
    </section>
  )
}

export default Hero
