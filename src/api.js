const request = async (path, { method = 'GET', body, token } = {}) => {
  const headers = {}
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }
  let payload
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
    payload = JSON.stringify(body)
  }
  const response = await fetch(`/api/v1${path}`, {
    method,
    headers,
    body: payload,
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

export const createChannel = (name, token) => request('/channels', { method: 'POST', body: { name }, token })

export const renameChannel = (id, name, token) => request(`/channels/${id}`, { method: 'PATCH', body: { name }, token })

export const deleteChannel = (id, token) => request(`/channels/${id}`, { method: 'DELETE', token })

export const createMessage = ({ body, channelId, username }, token) =>
  request('/messages', { method: 'POST', body: { body, channelId, username }, token })

export const renameMessage = (id, body, token) => request(`/messages/${id}`, { method: 'PATCH', body: { body }, token })

export const deleteMessage = (id, token) => request(`/messages/${id}`, { method: 'DELETE', token })

export default request
