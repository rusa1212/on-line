const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8000').replace(/\/$/, '')

export async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  })

  if (!response.ok) {
    const body = await response.json().catch(() => null)
    throw new Error(body?.detail || `API 요청 실패 (${response.status})`)
  }

  if (response.status === 204) return null
  return response.json()
}

export const api = {
  health: () => apiRequest('/api/health'),
  saveCharacter: (character) => apiRequest('/api/characters', {
    method: 'POST',
    body: JSON.stringify(character),
  }),
  loadRoom: () => apiRequest('/api/rooms/default'),
  saveRoom: (furniture) => apiRequest('/api/rooms/default', {
    method: 'PUT',
    body: JSON.stringify({ furniture }),
  }),
}
