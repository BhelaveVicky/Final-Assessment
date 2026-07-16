import { useInfiniteQuery } from '@tanstack/react-query'
import { fetchPosts } from '../api/posts.jsx'

// Custom hook for fetching posts with infinite scroll
export function usePosts() {
  return useInfiniteQuery({
    queryKey: ['posts'],
    queryFn: async ({ pageParam = 0 }) => {
      return await fetchPosts(10, pageParam)
    },
    getNextPageParam: (lastPage) => {
      // Calculate next page parameter
      if (lastPage.skip + lastPage.limit < lastPage.total) {
        return lastPage.skip + lastPage.limit
      }
      return undefined // No more pages
    },
    initialPageParam: 0,
  })
}
