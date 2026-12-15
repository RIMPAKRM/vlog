import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { postsApi, useAddPostMutation } from '../app/postsApi'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import { store } from '../app/store'
import { PAGE_SIZE } from '../constants'
import type { Post } from '../types/post'

const createPostSchema = z.object({
  title: z
    .string()
    .min(5, 'Заголовок: минимум 5 символов')
    .max(100, 'Заголовок: максимум 100 символов'),
  body: z.string().min(50, 'Текст: минимум 50 символов'),
  tags: z
    .string()
    .refine(
      (value) => value.split(',').some((tag) => tag.trim().length > 0),
      'Добавьте хотя бы один тег',
    ),
})

type CreatePostForm = z.infer<typeof createPostSchema>

function NewPostPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const user = useAppSelector((state) => state.auth.user)
  const [addPost] = useAddPostMutation()
  const [serverError, setServerError] = useState('')
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CreatePostForm>({
    resolver: zodResolver(createPostSchema),
  })

  const onSubmit = async (data: CreatePostForm) => {
    setServerError('')
    const tags = data.tags
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean)
    try {
      const created = await addPost({
        title: data.title,
        body: data.body,
        tags,
        userId: user?.id,
      }).unwrap()
      const post: Post = {
        ...created,
        reactions: created.reactions ?? { likes: 0, dislikes: 0 },
        views: created.views ?? 0,
      }
      const baseArgs = { limit: PAGE_SIZE, skip: 0 }
      const cached = postsApi.endpoints.getPosts.select(baseArgs)(
        store.getState(),
      )
      if (!cached.data) {
        await dispatch(postsApi.endpoints.getPosts.initiate(baseArgs))
      }
      dispatch(
        postsApi.util.updateQueryData('getPosts', baseArgs, (draft) => {
          draft.posts.unshift(post)
          draft.total += 1
        }),
      )
      navigate('/', { replace: true })
    } catch {
      setServerError('Не удалось создать пост')
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Новый пост</h1>
        <Link to="/" className="text-sm text-indigo-600 hover:underline">
          ← К списку
        </Link>
      </div>

      <div className="card shadow-sm">
        <div className="card-body p-6">
          {serverError && (
            <div className="alert alert-danger py-2">{serverError}</div>
          )}
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <div>
              <label
                htmlFor="title"
                className="mb-1 block text-sm font-medium text-gray-700"
              >
                Заголовок
              </label>
              <input
                id="title"
                type="text"
                className={`form-control ${errors.title ? 'is-invalid' : ''}`}
                {...register('title')}
              />
              {errors.title && (
                <div className="invalid-feedback">
                  {errors.title.message}
                </div>
              )}
            </div>

            <div>
              <label
                htmlFor="body"
                className="mb-1 block text-sm font-medium text-gray-700"
              >
                Текст
              </label>
              <textarea
                id="body"
                rows={6}
                className={`form-control ${errors.body ? 'is-invalid' : ''}`}
                {...register('body')}
              />
              {errors.body && (
                <div className="invalid-feedback">{errors.body.message}</div>
              )}
            </div>

            <div>
              <label
                htmlFor="tags"
                className="mb-1 block text-sm font-medium text-gray-700"
              >
                Теги
              </label>
              <input
                id="tags"
                type="text"
                className={`form-control ${errors.tags ? 'is-invalid' : ''}`}
                placeholder="тег1, тег2, тег3"
                {...register('tags')}
              />
              {errors.tags ? (
                <div className="invalid-feedback">{errors.tags.message}</div>
              ) : (
                <p className="mt-1 text-xs text-gray-400">
                  Минимум один тег, через запятую
                </p>
              )}
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Создание...' : 'Создать пост'}
              </button>
              <Link to="/" className="btn btn-outline-secondary">
                Отмена
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default NewPostPage
