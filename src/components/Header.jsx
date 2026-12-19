import { ActionIcon, Group, Title } from '@mantine/core'
import { Link, useNavigate } from 'react-router-dom'
import useAuthStore from '../stores/authStore.js'

const Header = () => {
  const token = useAuthStore((state) => state.token)
  const logout = useAuthStore((state) => state.logout)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <Group h="100%" px="md" justify="space-between">
      <Title order={3} component={Link} to="/" c="inherit" style={{ textDecoration: 'none' }}>
        Hexlet Chat
      </Title>
      {token && (
        <ActionIcon variant="outline" onClick={handleLogout}>
          Выйти
        </ActionIcon>
      )}
    </Group>
  )
}

export default Header