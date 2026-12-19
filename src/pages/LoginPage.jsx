import { useState } from 'react'
import { Alert, Button, Paper, PasswordInput, TextInput, Title } from '@mantine/core'
import { useForm } from '@mantine/form'
import { useNavigate } from 'react-router-dom'
import { login as loginRequest } from '../api.js'
import useAuthStore from '../stores/authStore.js'

const LoginPage = () => {
  const [error, setError] = useState(null)
  const navigate = useNavigate()
  const authLogin = useAuthStore((state) => state.login)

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

  const handleSubmit = async ({ username, password }) => {
    setError(null)
    try {
      const data = await loginRequest({ username, password })
      authLogin({ token: data.token, username: data.username ?? username })
      navigate('/')
    } catch (e) {
      setError(e.message || 'Ошибка авторизации')
    }
  }

  return (
    <Paper component="form" maw={400} mx="auto" mt={40} p="xl" shadow="sm" onSubmit={form.onSubmit(handleSubmit)}>
      <Title order={1} mb="lg" ta="center">
        Войти
      </Title>
      {error && (
        <Alert color="red" mb="md">
          {error}
        </Alert>
      )}
      <TextInput mb="md" label="Ваш ник" autoComplete="username" {...form.getInputProps('username')} />
      <PasswordInput mb="lg" label="Пароль" autoComplete="current-password" {...form.getInputProps('password')} />
      <Button fullWidth type="submit">
        Войти
      </Button>
    </Paper>
  )
}

export default LoginPage
