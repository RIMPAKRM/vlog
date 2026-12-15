import { Link } from 'react-router-dom'
import type { Post } from '../types/post'
import FavoriteButton from './FavoriteButton'

function PostCard({ post }: { post: Post }) {
  return (
    <div className="group relative flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-indigo-300 hover:shadow-md">
      <FavoriteButton
        postId={post.id}
        className="absolute right-3 top-3 z-10"
      />
      <Link to={`/posts/${post.id}`} className="flex h-full flex-col">
        <h2 className="pr-8 text-lg font-semibold text-gray-900 group-hover:text-indigo-600">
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
    </div>
  )
}

export default PostCard
