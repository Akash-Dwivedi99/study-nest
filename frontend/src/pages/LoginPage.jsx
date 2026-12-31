import logo from '../assets/logo.png'
import loginImage from '../assets/login-page-image.png'

function LoginPage() {
  return (
    <main className="login-page">
      <section className="login-welcome">
        <img className="brand-logo object-fill" src={logo} alt=""/>
        <span>StudyNest</span>
        <h1>Buddy. Focus. Flourish.</h1>
        <p>A cozy place to study together, find your rhythm, and grow brighter.</p>
        <img className="login-art" src={loginImage} alt="A sunny library with bookshelves and outdoor seating"/>
      </section>

      <section className="login-form-panel">
        <p className="eyebrow">Your study space is waiting</p>
        <h2>Welcome to StudyNest</h2>
        <p>Sign in to continue your study journey.</p>

        <form className="login-form">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" placeholder="you@example.com" />

          <label htmlFor="password">Password</label>
          <input id="password" type="password" placeholder="Enter your password" />

          <div className="login-options">
            <label><input type="checkbox" /> Remember me</label>
            <a href="#forgot-password">Forgot password?</a>
          </div>

          <button className="lamp-button" type="submit">Log in</button>
        </form>

        <p className="login-signup">
          New to StudyNest? <a href="#create-account">Create an account</a>
        </p>
      </section>
    </main>
  )
}

export default LoginPage