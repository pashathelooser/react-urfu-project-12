import { ActionIcon, Group, Title } from '@mantine/core'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../stores/context.js'

const Header = () => {
  const { t } = useTranslation()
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
        {t('common.appName')}
      </Title>
      {token && (
        <ActionIcon variant="outline" onClick={handleLogout}>
          {t('common.logout')}
        </ActionIcon>
      )}
    </Group>
  )
}

export default Header