import { Button, Box, Paper, Title, Anchor } from '@mantine/core'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Header from '../components/Header.jsx'

const NotFoundPage = () => {
  const { t } = useTranslation()

  return (
    <Box>
      <Paper withBorder p="md">
        <Header />
      </Paper>
      <Paper maw={400} mx="auto" mt={40} p="xl" shadow="sm" ta="center">
        <Title order={1} mb="md">
          {t('notFound.title')}
        </Title>
        <Title order={4} mb="lg" c="dimmed">
          {t('notFound.subtitle')}
        </Title>
        <Button component={Link} to="/">
          {t('notFound.back')}
        </Button>
      </Paper>
    </Box>
  )
}

export default NotFoundPage