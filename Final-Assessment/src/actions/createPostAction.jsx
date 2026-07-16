// Action for creating a new post
import { addPost } from '../api/posts.jsx'

export async function createPostAction({ request }) {
  // Get form data
  const formData = await request.formData()
  const content = formData.get('content')

  // Validate content
  if (!content || content.trim() === '') {
    return { error: 'Content is required' }
  }

  // Create post
  await addPost(content)

  // Return success
  return { success: true }
}
