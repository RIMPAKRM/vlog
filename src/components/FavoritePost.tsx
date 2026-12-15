import { useGetPostQuery } from '../app/postsApi'
import PostCard from './PostCard'

function FavoritePost({ id }: { id: number }) {
  const { data: post, isLoading, isError } = useGetPostQuery(id)

  if (isLoading) {
    return (
      <li className="h-full">
        <div className="h-full animate-pulse rounded-2xl border border-gray-200 bg-white p-5">
          <div className="h-5 w-3/4 rounded bg-gray-200" />
          <div className="mt-3 h-4 w-full rounded bg-gray-100" />
          <div className="mt-2 h-4 w-2/3 rounded bg-gray-100" />
        </div>
      </li>
    )
  }

  if (isError || !post) {
    return null
  }

  return (
    <li className="h-full">
      <PostCard post={post} />
    </li>
  )
}

export default FavoritePost
