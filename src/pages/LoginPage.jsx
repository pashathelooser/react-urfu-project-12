import { useState } from 'react'
import { Anchor, Alert, Box, Button, Paper, PasswordInput, TextInput, Title } from '@mantine/core'
import { useForm } from '@mantine/form'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router-dom'
import { login as loginRequest } from '../api.js'
import Header from '../components/Header.jsx'
import { useAuthStore } from '../stores/context.js'

const LoginPage = () => {
  const { t } = useTranslation()
  const [error, setError] = useState(null)
  const navigate = useNavigate()
  const authLogin = useAuthStore((state) => state.login)

  const form = useForm({
    initialValues: {
      username: '',
      password: '',
    },
    validate: {
      username: (value) => (value.trim() ? null : t('login.errors.usernameRequired')),
      password: (value) => (value ? null : t('login.errors.passwordRequired')),
    },
  })

  const handleSubmit = async ({ username, password }) => {
    setError(null)
    try {
      const data = await loginRequest({ username, password })
      authLogin({ token: data.token, username: data.username ?? username })
      navigate('/')
    } catch (e) {
      setError(e.status === 401 ? t('login.invalidCredentials') : e.message || t('login.authError'))
    }
  }

  return (
    <Box>
      <Paper withBorder p="md">
        <Header />
      </Paper>
      <Paper component="form" maw={400} mx="auto" mt={40} p="xl" shadow="sm" onSubmit={form.onSubmit(handleSubmit)}>
        <Title order={1} mb="lg" ta="center">
          {t('login.title')}
        </Title>
        {error && (
          <Alert color="red" mb="md">
            {error}
          </Alert>
        )}
        <TextInput mb="md" label={t('login.username')} autoComplete="username" {...form.getInputProps('username')} />
        <PasswordInput mb="lg" label={t('login.password')} autoComplete="current-password" {...form.getInputProps('password')} />
        <Button fullWidth type="submit">
          {t('login.submit')}
        </Button>
        <Title order={5} ta="center" mt="md" fw={400}>
          {t('login.noAccount')}{' '}
          <Anchor component={Link} to="/signup">
            {t('login.signup')}
          </Anchor>
        </Title>
      </Paper>
    </Box>
  )
}

export default LoginPage
