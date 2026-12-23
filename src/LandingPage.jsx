import AboutUs from './AboutUs.jsx'

function LandingPage() {
  return (
    <main className="landing">
      <div className="landing-content">
        <h1>Paradise Nursery</h1>
        <AboutUs />
        <a className="button button-light" href="#/plants">
          Get Started
        </a>
      </div>
    </main>
  )
}

export default LandingPage
