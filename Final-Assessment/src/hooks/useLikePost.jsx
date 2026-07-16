import { useMutation, useQueryClient } from '@tanstack/react-query'
import { likePost } from '../api/posts.jsx'

// Custom hook for liking a post with optimistic updates
export function useLikePost() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: likePost,
    
    // Optimistic update - update UI before API response
    onMutate: async (postId) => {
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['posts'] })
      
      // Snapshot previous value
      const previousData = queryClient.getQueryData(['posts'])
      
      // Optimistically update to the new value
      queryClient.setQueryData(['posts'], (old) => {
        return {
          ...old,
          pages: old.pages.map((page) => ({
            ...page,
            posts: page.posts.map((post) =>
              post.id === postId
                ? { ...post, reactions: post.reactions + 1 }
                : post
            ),
          })),
        }
      })
      
      // Return context with previous data for rollback
      return { previousData }
    },
    
    // Rollback on error
    onError: (err, postId, context) => {
      queryClient.setQueryData(['posts'], context.previousData)
    },
  })
}
