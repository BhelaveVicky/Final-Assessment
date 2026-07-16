// API functions for users
const API_BASE = '/api'

// Fetch user by ID
export async function fetchUser(userId = 1) {
  const response = await fetch(`${API_BASE}/users/${userId}`)
  const data = await response.json()
  return data
}
