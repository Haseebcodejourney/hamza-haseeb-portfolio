import '../styles/Welcome.scss'

const Welcome = () => {
  const handleSubmit = (event) => {
    event.preventDefault()
    // Add form submission logic here
  }

  return (
    <section className="welcome-section">
      <div className="welcome-content">
        <h1>Welcome to my Web
          Development Portofolio!</h1>
        <p>I'm Lily Smith, a passionate web developer based in USA. Here, you'll get a glimpse of my journey in the world of web development, where creativity meets functionality.</p>

        <form className="welcome-form" onSubmit={handleSubmit}>
          <label htmlFor="newsletter-email">Your email</label>
          <div className='input-wrapper'>
            <input
              id="newsletter-email"
              name="email"
              type="email"
              placeholder="Enter your email"
              required
            />
            <button type="submit" className="btn-primary">
              Require Offer
            </button>
          </div>
        </form>

        <p className="welcome-note">
          Read my <a href="/terms-and-conditions">Terms and Conditions</a>.
        </p>
      </div>
      <div className='welcome-image'>
        <figure>
          <img src="https://themewagon.github.io/Next.js-Tailwind-CSS-Portfolio-Template/image/image-7.svg" alt="Welcome" width={640} height={576} />
        </figure>
      </div>
    </section>
  )
}

export default Welcome
