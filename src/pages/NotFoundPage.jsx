import { Button, Paper, Title } from '@mantine/core'
import { Link } from 'react-router-dom'

const NotFoundPage = () => (
  <Paper maw={400} mx="auto" mt={40} p="xl" shadow="sm" ta="center">
    <Title order={1} mb="md">
      404
    </Title>
    <Title order={4} mb="lg" c="dimmed">
      Страница не найдена
    </Title>
    <Button component={Link} to="/">
      На главную
    </Button>
  </Paper>
)

export default NotFoundPage
