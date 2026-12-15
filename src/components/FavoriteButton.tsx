import { toggleFavorite } from '../app/favoritesSlice'
import { useAppDispatch, useAppSelector } from '../app/hooks'

interface FavoriteButtonProps {
  postId: number
  withLabel?: boolean
  className?: string
}

function FavoriteButton({
  postId,
  withLabel = false,
  className = '',
}: FavoriteButtonProps) {
  const dispatch = useAppDispatch()
  const isFavorite = useAppSelector((state) =>
    state.favorites.ids.includes(postId),
  )

  return (
    <button
      type="button"
      onClick={() => dispatch(toggleFavorite(postId))}
      aria-pressed={isFavorite}
      aria-label={isFavorite ? 'Убрать из избранного' : 'В избранное'}
      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium transition ${
        isFavorite ? 'text-red-500' : 'text-gray-400 hover:text-red-400'
      } ${className}`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill={isFavorite ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth={1.5}
        className="h-5 w-5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
        />
      </svg>
      {withLabel && (isFavorite ? 'В избранном' : 'В избранное')}
    </button>
  )
}

export default FavoriteButton
