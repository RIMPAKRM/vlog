import { Link, Outlet } from 'react-router-dom'
import { logout } from '../app/authSlice'
import { useGetMeQuery } from '../app/authApi'
import { useAppDispatch, useAppSelector } from '../app/hooks'

function Layout() {
  const dispatch = useAppDispatch()
  const favoritesCount = useAppSelector(
    (state) => state.favorites.ids.length,
  )
  const token = useAppSelector((state) => state.auth.token)
  const authUser = useAppSelector((state) => state.auth.user)
  const { data: me } = useGetMeQuery(undefined, { skip: !token })
  const user = me ?? authUser

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link to="/" className="text-xl font-bold text-indigo-700">
            Блог
          </Link>
          <nav className="flex items-center gap-6">
            <Link
              to="/favorites"
              className="flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-indigo-600"
            >
              Избранное
              <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-xs font-semibold text-indigo-700">
                {favoritesCount}
              </span>
            </Link>
            {token ? (
              <div className="flex items-center gap-3">
                {user && (
                  <span className="flex items-center gap-2 text-sm font-medium text-gray-700">
                    <img
                      src={user.image}
                      alt={user.firstName}
                      className="h-8 w-8 rounded-full"
                    />
                    {user.firstName} {user.lastName}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => dispatch(logout())}
                  className="rounded-lg px-3 py-1.5 text-sm font-medium text-gray-600 transition hover:bg-gray-100 hover:text-gray-900"
                >
                  Выйти
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-indigo-700"
              >
                Войти
              </Link>
            )}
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
