import { useState } from 'react'
import { Alert, Anchor, Box, Button, Paper, PasswordInput, TextInput, Title } from '@mantine/core'
import { useForm } from '@mantine/form'
import { Link, useNavigate } from 'react-router-dom'
import { signup as signupRequest } from '../api.js'
import Header from '../components/Header.jsx'
import useAuthStore from '../stores/authStore.js'

const SignupPage = () => {
  const [error, setError] = useState(null)
  const navigate = useNavigate()
  const authLogin = useAuthStore((state) => state.login)

  const form = useForm({
    initialValues: {
      username: '',
      password: '',
      confirmPassword: '',
    },
    validate: {
      username: (value) => {
        const trimmed = value.trim()
        if (!trimmed) {
          return 'Username is required'
        }
        if (trimmed.length < 3 || trimmed.length > 20) {
          return 'Username must be from 3 to 20 characters'
        }
        return null
      },
      password: (value) => {
        if (!value) {
          return 'Password is required'
        }
        if (value.length < 6) {
          return 'Password must be at least 6 characters'
        }
        return null
      },
      confirmPassword: (value, values) => {
        if (!value) {
          return 'Password is required'
        }
        if (value !== values.password) {
          return 'Passwords do not match'
        }
        return null
      },
    },
  })

  const handleSubmit = async ({ username, password }) => {
    setError(null)
    try {
      const data = await signupRequest({ username, password })
      authLogin({ token: data.token, username: data.username ?? username })
      navigate('/')
    } catch (e) {
      setError(e.message || 'Ошибка регистрации')
    }
  }

  return (
    <Box>
      <Paper withBorder p="md">
        <Header />
      </Paper>
      <Paper component="form" maw={400} mx="auto" mt={40} p="xl" shadow="sm" onSubmit={form.onSubmit(handleSubmit)}>
        <Title order={1} mb="lg" ta="center">
          Регистрация
        </Title>
        {error && (
          <Alert color="red" mb="md">
            {error}
          </Alert>
        )}
        <TextInput mb="md" label="Имя пользователя" autoComplete="username" {...form.getInputProps('username')} />
        <PasswordInput mb="md" label="Пароль" autoComplete="new-password" {...form.getInputProps('password')} />
        <PasswordInput mb="lg" label="Подтверждение пароля" autoComplete="new-password" {...form.getInputProps('confirmPassword')} />
        <Button fullWidth type="submit">
          Зарегистрироваться
        </Button>
        <Title order={5} ta="center" mt="md" fw={400}>
          Уже есть аккаунт?{' '}
          <Anchor component={Link} to="/login">
            Войти
          </Anchor>
        </Title>
      </Paper>
    </Box>
  )
}

export default SignupPage