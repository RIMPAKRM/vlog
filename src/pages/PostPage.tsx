import { skipToken } from '@reduxjs/toolkit/query'
import { Link, useParams } from 'react-router-dom'
import {
  useGetPostCommentsQuery,
  useGetPostQuery,
} from '../app/postsApi'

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
    return <p>Загрузка...</p>
  }

  if (isError || !post) {
    return (
      <div>
        <p>Пост не найден</p>
        <Link to="/">Назад к списку</Link>
      </div>
    )
  }

  return (
    <div>
      <Link to="/">← Назад к списку</Link>
      <h1>{post.title}</h1>
      <p>
        {post.tags.map((tag) => (
          <span key={tag}>#{tag} </span>
        ))}
      </p>
      <p>{post.body}</p>
      <p>
        Лайки: {post.reactions.likes} | Просмотры: {post.views}
      </p>

      <h2>Комментарии</h2>
      {commentsLoading && <p>Загрузка комментариев...</p>}
      {commentsError && <p>Не удалось загрузить комментарии</p>}
      {commentsData &&
        (commentsData.comments.length === 0 ? (
          <p>Комментариев нет</p>
        ) : (
          <ul>
            {commentsData.comments.map((comment) => (
              <li key={comment.id}>
                <strong>{comment.user.fullName}</strong> (
                {comment.user.username})
                <p>{comment.body}</p>
                <span>Лайки: {comment.likes}</span>
              </li>
            ))}
          </ul>
        ))}
    </div>
  )
}

export default PostPage
