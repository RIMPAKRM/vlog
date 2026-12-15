import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <div className="container py-5 text-center">
      <h1 className="display-4 text-muted">404</h1>
      <p className="lead">Страница не найдена</p>
      <Link to="/" className="btn btn-primary">
        На главную
      </Link>
    </div>
  )
}

export default NotFoundPage
