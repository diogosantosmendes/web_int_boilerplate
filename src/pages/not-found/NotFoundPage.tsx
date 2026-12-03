import { Link } from 'react-router'

function NotFoundPage() {
  return (
    <main className="container min-vh-100 d-flex flex-column justify-content-center align-items-center text-center">
      <p className="display-1 fw-bold text-primary mb-0">404</p>
      <h1 className="h2">Page not found</h1>
      <p className="text-body-secondary">
        The page you are looking for does not exist.
      </p>
      <Link className="btn btn-primary" to="/">
        Back to home
      </Link>
    </main>
  )
}

export default NotFoundPage
