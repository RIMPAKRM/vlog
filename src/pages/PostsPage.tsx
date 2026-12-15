import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useGetPostsQuery, useGetTagsQuery } from '../app/postsApi'
import { PAGE_SIZE } from '../constants'
import type { PostsResponse } from '../types/post'
import PostCard from '../components/PostCard'

function PostsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const page = Math.max(1, Number(searchParams.get('page')) || 1)
  const q = searchParams.get('q') ?? ''
  const tag = searchParams.get('tag') ?? ''

  const [input, setInput] = useState(q)
  const [prevQ, setPrevQ] = useState(q)
  if (prevQ !== q) {
    setPrevQ(q)
    setInput(q)
  }

  const { data: tags } = useGetTagsQuery()

  const {
    data: freshData,
    isLoading,
    isError,
    isFetching,
  } = useGetPostsQuery({
    q: q || undefined,
    tag: tag || undefined,
    limit: PAGE_SIZE,
    skip: (page - 1) * PAGE_SIZE,
  })

  const [lastData, setLastData] = useState<PostsResponse>()
  if (freshData && freshData !== lastData) {
    setLastData(freshData)
  }
  const data = freshData ?? lastData

  useEffect(() => {
    if (input === q) return
    const timeout = setTimeout(() => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev)
          if (input.trim()) {
            next.set('q', input)
            next.delete('tag')
          } else {
            next.delete('q')
          }
          next.delete('page')
          return next
        },
        { replace: true },
      )
    }, 400)
    return () => clearTimeout(timeout)
  }, [input, q, setSearchParams])

  const goToPage = (nextPage: number) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      if (nextPage > 1) next.set('page', String(nextPage))
      else next.delete('page')
      return next
    })
  }

  const selectTag = (value: string) => {
    if (value === tag) return
    setInput('')
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      if (value) next.set('tag', value)
      else next.delete('tag')
      next.delete('q')
      next.delete('page')
      return next
    })
  }

  const resetFilters = () => {
    setInput('')
    setSearchParams({})
  }

  if (!data) {
    if (isLoading) {
      return (
        <div className="flex justify-center py-16">
          <div className="spinner-border text-indigo-600" role="status">
            <span className="visually-hidden">Загрузка...</span>
          </div>
        </div>
      )
    }
    return (
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="alert alert-danger">
          {isError ? 'Не удалось загрузить посты' : 'Нет данных'}
        </div>
      </div>
    )
  }

  const totalPages = Math.ceil(data.total / PAGE_SIZE)
  const pageNumbers: number[] = []
  const startPage = Math.max(1, page - 2)
  const endPage = Math.min(totalPages, page + 2)
  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(i)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-2 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Блог</h1>
        <div className="flex items-center gap-4">
          <p className="flex items-center text-sm text-gray-500">
            Всего постов: {data.total}
            {isFetching && (
              <span
                className="spinner-border spinner-border-sm ms-2 text-indigo-600"
                role="status"
              >
                <span className="visually-hidden">Обновление...</span>
              </span>
            )}
          </p>
          <Link to="/posts/new" className="btn btn-primary btn-sm">
            + Создать пост
          </Link>
        </div>
      </div>

      <div className="mb-6 flex flex-wrap items-end gap-4">
        <div className="min-w-56 flex-1">
          <label
            htmlFor="post-search"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Поиск по постам
          </label>
          <input
            id="post-search"
            type="search"
            className="form-control"
            placeholder="Введите запрос..."
            value={input}
            onChange={(event) => setInput(event.target.value)}
          />
        </div>
        <div className="w-full max-w-56">
          <label
            htmlFor="tag-filter"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Тег
          </label>
          <select
            id="tag-filter"
            className="form-select"
            value={tag}
            onChange={(event) => selectTag(event.target.value)}
          >
            <option value="">Все теги</option>
            {tags?.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      {data.posts.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-lg text-gray-500">Ничего не найдено</p>
          <p className="mt-1 text-sm text-gray-400">
            Попробуйте изменить запрос или фильтр
          </p>
          {(q || tag) && (
            <button
              type="button"
              className="btn btn-outline-secondary btn-sm mt-4"
              onClick={resetFilters}
            >
              Сбросить фильтры
            </button>
          )}
        </div>
      ) : (
        <>
          <ul
            className={`grid gap-6 transition-opacity sm:grid-cols-2 lg:grid-cols-3 ${
              isFetching ? 'opacity-60' : ''
            }`}
          >
            {data.posts.map((post) => (
              <li key={post.id} className="h-full">
                <PostCard post={post} />
              </li>
            ))}
          </ul>

          {totalPages > 1 && (
            <nav aria-label="Пагинация" className="mt-8">
              <ul className="pagination justify-content-center">
                <li className={`page-item ${page <= 1 ? 'disabled' : ''}`}>
                  <button
                    type="button"
                    className="page-link"
                    onClick={() => goToPage(page - 1)}
                    disabled={page <= 1}
                  >
                    Назад
                  </button>
                </li>
                {pageNumbers.map((n) => (
                  <li
                    key={n}
                    className={`page-item ${n === page ? 'active' : ''}`}
                  >
                    <button
                      type="button"
                      className="page-link"
                      onClick={() => goToPage(n)}
                    >
                      {n}
                    </button>
                  </li>
                ))}
                <li
                  className={`page-item ${page >= totalPages ? 'disabled' : ''}`}
                >
                  <button
                    type="button"
                    className="page-link"
                    onClick={() => goToPage(page + 1)}
                    disabled={page >= totalPages}
                  >
                    Вперёд
                  </button>
                </li>
              </ul>
            </nav>
          )}
        </>
      )}
    </div>
  )
}

export default PostsPage
