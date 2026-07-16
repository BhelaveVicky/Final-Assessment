// Loader for home route - fetches user profile
import { fetchUser } from '../api/users.jsx'

export async function homeLoader() {
  // Fetch current user profile
  const user = await fetchUser(1)
  return user
}
