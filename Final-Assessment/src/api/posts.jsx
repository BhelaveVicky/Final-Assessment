// API functions for posts
const API_BASE = '/api'

// Fetch posts with pagination
export async function fetchPosts(limit = 10, skip = 0) {
  const response = await fetch(`${API_BASE}/posts?limit=${limit}&skip=${skip}`)
  const data = await response.json()
  return data
}

// Add a new post
export async function addPost(content) {
  const response = await fetch(`${API_BASE}/posts/add`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      content,
      userId: 1,
      reactions: Array(5).fill(0),
    }),
  })
  const data = await response.json()
  return data
}

// Like a post
export async function likePost(postId) {
  const response = await fetch(`${API_BASE}/posts/${postId}/like`, {
    method: 'POST',
  })
  const data = await response.json()
  return data
}
