import { Link } from 'react-router-dom'
import { useAppSelector } from '../app/hooks'
import FavoritePost from '../components/FavoritePost'

function FavoritesPage() {
  const ids = useAppSelector((state) => state.favorites.ids)

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900">Избранное</h1>
      <p className="mt-1 text-sm text-gray-500">Сохранено постов: {ids.length}</p>

      {ids.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-lg text-gray-500">В избранном пусто</p>
          <p className="mt-1 text-sm text-gray-400">
            Нажимайте на сердечко в каталоге, чтобы сохранять посты
          </p>
          <Link to="/" className="btn btn-primary mt-4 inline-block">
            Перейти в каталог
          </Link>
        </div>
      ) : (
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ids.map((id) => (
            <FavoritePost key={id} id={id} />
          ))}
        </ul>
      )}
    </div>
  )
}

export default FavoritesPage
