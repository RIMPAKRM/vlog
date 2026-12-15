import { skipToken } from '@reduxjs/toolkit/query'
import { Link, useParams } from 'react-router-dom'
import {
  useGetPostCommentsQuery,
  useGetPostQuery,
} from '../app/postsApi'
import FavoriteButton from '../components/FavoriteButton'

function PostPage() {
  const { id } = useParams<{ id: string }>()
  const {
    data: post,
    isLoading,
    isError,
  } = useGetPostQuery(id ?? skipToken)
  const {
    data: commentsData,
    isLoading: commentsLoading,
    isError: commentsError,
  } = useGetPostCommentsQuery(id ?? skipToken)

  if (isLoading) {
    return (
      <div className="flex justify-center p-10">
        <div className="spinner-border text-indigo-600" role="status">
          <span className="visually-hidden">Загрузка...</span>
        </div>
      </div>
    )
  }

  if (isError || !post) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <div className="alert alert-warning">Пост не найден</div>
        <Link to="/" className="btn btn-outline-secondary mt-3">
          ← Назад к списку
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <Link
        to="/"
        className="btn btn-outline-secondary btn-sm mb-6 inline-flex items-center gap-1"
      >
        ← Назад к списку
      </Link>

      <article className="card overflow-hidden shadow-sm">
        <div className="card-body p-6 sm:p-8">
          <div className="mb-4 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700"
              >
                #{tag}
              </span>
            ))}
          </div>

          <h1 className="mb-3 text-2xl font-bold leading-tight text-gray-900 sm:text-3xl">
            {post.title}
          </h1>

          <div className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-1 border-b border-gray-100 pb-4 text-sm text-gray-500">
            <span>
              Лайки:{' '}
              <strong className="text-gray-900">{post.reactions.likes}</strong>
            </span>
            <span>
              Просмотры:{' '}
              <strong className="text-gray-900">{post.views}</strong>
            </span>
            <FavoriteButton
              postId={post.id}
              withLabel
              className="ml-auto"
            />
          </div>

          <p className="whitespace-pre-line text-base leading-relaxed text-gray-700">
            {post.body}
          </p>
        </div>
      </article>

      <section className="card mt-6 shadow-sm">
        <div className="card-header flex items-center justify-between font-semibold">
          <span>Комментарии</span>
          {commentsData && (
            <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">
              {commentsData.total}
            </span>
          )}
        </div>

        {commentsLoading && (
          <div className="card-body flex items-center gap-2 text-gray-500">
            <span
              className="spinner-border spinner-border-sm"
              role="status"
            />
            Загрузка комментариев...
          </div>
        )}

        {commentsError && (
          <div className="card-body">
            <div className="alert alert-danger mb-0">
              Не удалось загрузить комментарии
            </div>
          </div>
        )}

        {commentsData && commentsData.comments.length === 0 && (
          <div className="card-body text-gray-500">Комментариев нет</div>
        )}

        {commentsData && commentsData.comments.length > 0 && (
          <ul className="list-group list-group-flush">
            {commentsData.comments.map((comment) => (
              <li
                key={comment.id}
                className="list-group-item transition hover:bg-gray-50"
              >
                <div className="flex gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
                    {comment.user.fullName.charAt(0).toUpperCase()}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <strong className="truncate text-gray-900">
                        {comment.user.fullName}
                      </strong>
                      <span className="shrink-0 text-xs text-gray-400">
                        @{comment.user.username}
                      </span>
                    </div>
                    <p className="mb-1 mt-1 text-sm text-gray-700">
                      {comment.body}
                    </p>
                    <span className="text-xs text-gray-400">
                      Лайки: {comment.likes}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}

export default PostPage
