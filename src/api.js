const request = async (path, { method = 'GET', body, token } = {}) => {
  const headers = { 'Content-Type': 'application/json' }
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }
  const response = await fetch(`/api/v1${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    const error = new Error(data.message || response.statusText)
    error.status = response.status
    throw error
  }
  return data
}

export const login = (credentials) => request('/login', { method: 'POST', body: credentials })

export const signup = (credentials) => request('/signup', { method: 'POST', body: credentials })

export const getChannels = (token) => request('/channels', { token })

export const getMessages = (token) => request('/messages', { token })

export default request
