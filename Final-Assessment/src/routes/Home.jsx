import { useLoaderData, useNavigation } from 'react-router-dom'
import { lazy, Suspense, useState, useCallback, useEffect } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { usePosts } from '../hooks/usePosts.jsx'
import { useLikePost } from '../hooks/useLikePost.jsx'
import Profile from '../components/Profile'
import NewPostForm from '../components/NewPostForm'
import PostCard from '../components/PostCard'
import ReplyModal from '../components/ReplyModal'

// Lazy load TrendingAnalytics for performance
const TrendingAnalytics = lazy(() => import('../components/TrendingAnalytics'))

// Home page component
function Home() {
  // Get user data from loader
  const user = useLoaderData()
  
  // React Query hooks
  const queryClient = useQueryClient()
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = usePosts()
  const likePost = useLikePost()
  
  // React Router navigation
  const navigation = useNavigation()
  
  // Local state for reply modal
  const [replyTo, setReplyTo] = useState(null)

  // Invalidate posts cache after form submission
  useEffect(() => {
    if (navigation.state === 'idle' && navigation.formData) {
      queryClient.invalidateQueries({ queryKey: ['posts'] })
    }
  }, [navigation.state, navigation.formData, queryClient])

  // Handle like - wrapped in useCallback for performance
  const handleLike = useCallback((postId) => {
    likePost.mutate(postId)
  }, [likePost])

  // Handle reply - wrapped in useCallback for performance
  const handleReply = useCallback((post) => {
    setReplyTo(post)
  }, [])

  // Close modal - wrapped in useCallback for performance
  const handleCloseModal = useCallback(() => {
    setReplyTo(null)
  }, [])

  return (
    <div className="flex gap-6">
      {/* Main Content */}
      <div className="flex-1">
        {/* Profile Section */}
        <Profile user={user} />
        
        {/* New Post Form */}
        <NewPostForm />
        
        {/* Posts Feed */}
        <div>
          {data?.pages.map((page, index) => (
            <div key={index}>
              {page.posts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onLike={handleLike}
                  onReply={handleReply}
                />
              ))}
            </div>
          ))}
          
          {/* Load More Button */}
          {hasNextPage && (
            <button
              onClick={() => fetchNextPage()}
              disabled={isFetchingNextPage}
              className="w-full py-3 mt-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {isFetchingNextPage ? 'Loading...' : 'Load More'}
            </button>
          )}
        </div>
      </div>

      {/* Sidebar */}
      <div className="w-80">
        <Suspense fallback={<div className="bg-gray-100 rounded-lg p-6">Loading trending...</div>}>
          <TrendingAnalytics />
        </Suspense>
      </div>

      {/* Reply Modal */}
      {replyTo && <ReplyModal post={replyTo} onClose={handleCloseModal} />}
    </div>
  )
}

export default Home
