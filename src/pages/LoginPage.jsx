import { Button, Paper, Title } from '@mantine/core'
import { PasswordInput, TextInput } from '@mantine/core'
import { useForm } from '@mantine/form'

const LoginPage = () => {
  const form = useForm({
    initialValues: {
      username: '',
      password: '',
    },
    validate: {
      username: (value) => (value.trim() ? null : 'Username is required'),
      password: (value) => (value ? null : 'Password is required'),
    },
  })

  return (
    <Paper component="form" maw={400} mx="auto" mt={40} p="xl" shadow="sm" onSubmit={form.onSubmit(() => {})}>
      <Title order={1} mb="lg" ta="center">
        Войти
      </Title>
      <TextInput mb="md" label="Ваш ник" autoComplete="username" {...form.getInputProps('username')} />
      <PasswordInput mb="lg" label="Пароль" autoComplete="current-password" {...form.getInputProps('password')} />
      <Button fullWidth type="submit">
        Войти
      </Button>
    </Paper>
  )
}

export default LoginPage
