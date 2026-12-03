import { useState } from 'react'
import { Link } from 'react-router'
import heroImg from '../../assets/hero.png'
import reactLogo from '../../assets/react.svg'
import viteLogo from '../../assets/vite.svg'

function HomePage() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-vh-100 bg-body-tertiary">
      <nav className="navbar bg-white border-bottom">
        <div className="container">
          <Link className="navbar-brand fw-semibold" to="/">
            React + Vite
          </Link>
          <span className="navbar-text">Project starter</span>
        </div>
      </nav>

      <main className="container py-5">
        <section className="row justify-content-center text-center mb-5">
          <div className="col-lg-8">
            <div className="d-flex justify-content-center align-items-center gap-4 mb-4">
              <img src={heroImg} width="120" height="126" alt="" />
              <img src={reactLogo} height="48" alt="React logo" />
              <img src={viteLogo} height="48" alt="Vite logo" />
            </div>
            <span className="badge text-bg-primary mb-3">Ready to build</span>
            <h1 className="display-5 fw-bold text-body-emphasis">
              Get started
            </h1>
            <p className="lead text-body-secondary">
              Edit <code>src/pages/home/HomePage.tsx</code> and save to test HMR.
            </p>
            <button
              type="button"
              className="btn btn-primary btn-lg mt-2"
              onClick={() => setCount((currentCount) => currentCount + 1)}
            >
              Count is {count}
            </button>
          </div>
        </section>

        <section className="row g-4">
          <div className="col-md-6">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h2 className="h4 card-title">Documentation</h2>
                <p className="card-text text-body-secondary">
                  Your questions, answered.
                </p>
                <div className="d-flex flex-wrap gap-2">
                  <a
                    className="btn btn-outline-primary"
                    href="https://vite.dev/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Explore Vite
                  </a>
                  <a
                    className="btn btn-outline-primary"
                    href="https://react.dev/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Learn React
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h2 className="h4 card-title">Connect with us</h2>
                <p className="card-text text-body-secondary">
                  Join the Vite community.
                </p>
                <div className="d-flex flex-wrap gap-2">
                  <a
                    className="btn btn-outline-secondary"
                    href="https://github.com/vitejs/vite"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub
                  </a>
                  <a
                    className="btn btn-outline-secondary"
                    href="https://chat.vite.dev/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Vite Discord
                  </a>
                  <a
                    className="btn btn-outline-secondary"
                    href="https://x.com/vite_js"
                    target="_blank"
                    rel="noreferrer"
                  >
                    X.com
                  </a>
                  <a
                    className="btn btn-outline-secondary"
                    href="https://bsky.app/profile/vite.dev"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Bluesky
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default HomePage
