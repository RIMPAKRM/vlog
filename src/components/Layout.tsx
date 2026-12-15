import { Link, Outlet } from 'react-router-dom'
import { useAppSelector } from '../app/hooks'

function Layout() {
  const favoritesCount = useAppSelector(
    (state) => state.favorites.ids.length,
  )

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link to="/" className="text-xl font-bold text-indigo-700">
            Блог
          </Link>
          <nav>
            <Link
              to="/favorites"
              className="flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-indigo-600"
            >
              Избранное
              <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-xs font-semibold text-indigo-700">
                {favoritesCount}
              </span>
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
