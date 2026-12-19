import { Navigate } from 'react-router-dom'
import useAuthStore from '../stores/authStore.js'

const HomePage = () => {
  const token = useAuthStore((state) => state.token)

  if (!token) {
    return <Navigate to="/login" replace />
  }

  return <div>Chat</div>
}

export default HomePage
