import { Link } from 'react-router-dom'
import { useGetPostsQuery } from '../app/postsApi'

function PostsPage() {
  const { data, isLoading, isError } = useGetPostsQuery()

  if (isLoading) {
    return <p>Загрузка...</p>
  }

  if (isError || !data) {
    return <p>Не удалось загрузить посты</p>
  }

  return (
    <div>
      <h1>Блог</h1>
      <ul>
        {data.posts.map((post) => (
          <li key={post.id}>
            <Link to={`/posts/${post.id}`}>
              <h2>{post.title}</h2>
              <p>
                {post.body.slice(0, 100)}
                {post.body.length > 100 ? '…' : ''}
              </p>
              <p>
                {post.tags.map((tag) => (
                  <span key={tag}>#{tag} </span>
                ))}
              </p>
              <p>
                Лайки: {post.reactions.likes} | Просмотры: {post.views}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default PostsPage
