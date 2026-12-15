import { Link } from 'react-router-dom'
import { useGetPostsQuery } from '../app/postsApi'

function PostsPage() {
  const { data, isLoading, isError } = useGetPostsQuery()

  if (isLoading) {
    return <p className="p-8 text-center text-gray-500">Загрузка...</p>
  }

  if (isError || !data) {
    return (
      <p className="p-8 text-center text-gray-500">
        Не удалось загрузить посты
      </p>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900">Блог</h1>
      <p className="mt-1 text-sm text-gray-500">
        Всего постов: {data.total}
      </p>

      <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {data.posts.map((post) => (
          <li key={post.id} className="h-full">
            <Link
              to={`/posts/${post.id}`}
              className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-indigo-300 hover:shadow-md"
            >
              <h2 className="text-lg font-semibold text-gray-900 group-hover:text-indigo-600">
                {post.title}
              </h2>
              <p className="mt-2 line-clamp-3 flex-1 text-sm text-gray-600">
                {post.body.slice(0, 100)}
                {post.body.length > 100 ? '…' : ''}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3 text-sm text-gray-500">
                <span>Лайки: {post.reactions.likes}</span>
                <span>Просмотры: {post.views}</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default PostsPage
