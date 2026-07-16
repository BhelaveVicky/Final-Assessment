import { memo } from 'react'

// PostCard component - displays individual post
// Wrapped in React.memo to prevent unnecessary re-renders
function PostCard({ post, onLike, onReply }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-4">
      {/* User Name */}
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
          {post.userId}
        </div>
        <span className="font-semibold text-gray-800">User {post.userId}</span>
      </div>

      {/* Post Content */}
      <p className="text-gray-700 mb-4 leading-relaxed">{post.body}</p>

      {/* Tags */}
      {post.tags && post.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags.map((tag, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-3">
        {/* Like Button */}
        <button
          onClick={() => onLike(post.id)}
          className={`flex items-center gap-2 px-4 py-2 rounded-full transition-colors ${
            post.reactions > 0
              ? 'bg-red-500 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          ❤️ {post.reactions}
        </button>

        {/* Reply Button */}
        <button
          onClick={() => onReply(post)}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
        >
          💬 Reply
        </button>
      </div>
    </div>
  )
}

export default memo(PostCard)
