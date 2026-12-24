// API utility functions for frontend-backend communication

// In PRODUCTION: Set 'VITE_API_BASE_URL' in your deployment settings (e.g., Vercel/Netlify) to your live backend URL.
// In DEVELOPMENT: It falls back to localhost if the env var is missing.
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'

/**
 * Generic API request handler
 */
async function apiRequest(endpoint, options = {}) {
  const url = `${API_BASE_URL}/api${endpoint}`
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  }

  // Add body if provided
  if (options.body && typeof options.body === 'object') {
    config.body = JSON.stringify(options.body)
  }

  try {
    const response = await fetch(url, config)
    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || `API error: ${response.statusText}`)
    }

    return data
  } catch (error) {
    // Handle network errors
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      throw new Error('Network error. Please check your connection.')
    }
    throw error
  }
}

/**
 * Subscribe to newsletter
 */
export async function subscribeEmail(email) {
  return apiRequest('/subscribe', {
    method: 'POST',
    body: { email },
  })
}

/**
 * Submit join request
 */
export async function submitJoinRequest({ name, email, message, interest }) {
  return apiRequest('/join', {
    method: 'POST',
    body: { name, email, message, interest },
  })
}

/**
 * Fetch events
 */
export async function fetchEvents() {
  return apiRequest('/events', {
    method: 'GET',
  })
}

/**
 * Fetch sponsors
 */
export async function fetchSponsors() {
  return apiRequest('/sponsors', {
    method: 'GET',
  })
}

