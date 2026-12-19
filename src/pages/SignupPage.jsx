import { useState } from 'react'
import { Alert, Anchor, Box, Button, Paper, PasswordInput, TextInput, Title } from '@mantine/core'
import { useForm } from '@mantine/form'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router-dom'
import { signup as signupRequest } from '../api.js'
import Header from '../components/Header.jsx'
import { useAuthStore } from '../stores/context.js'

const SignupPage = () => {
  const { t } = useTranslation()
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
          return t('signup.errors.usernameRequired')
        }
        if (trimmed.length < 3 || trimmed.length > 20) {
          return t('signup.errors.usernameLength')
        }
        return null
      },
      password: (value) => {
        if (!value) {
          return t('signup.errors.passwordRequired')
        }
        if (value.length < 6) {
          return t('signup.errors.passwordLength')
        }
        return null
      },
      confirmPassword: (value, values) => {
        if (!value) {
          return t('signup.errors.confirmRequired')
        }
        if (value !== values.password) {
          return t('signup.errors.confirmMismatch')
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
      setError(e.status === 409 ? t('signup.userExists') : e.message || t('signup.regError'))
    }
  }

  return (
    <Box>
      <Paper withBorder p="md">
        <Header />
      </Paper>
      <Paper component="form" maw={400} mx="auto" mt={40} p="xl" shadow="sm" onSubmit={form.onSubmit(handleSubmit)}>
        <Title order={1} mb="lg" ta="center">
          {t('signup.title')}
        </Title>
        {error && (
          <Alert color="red" mb="md">
            {error}
          </Alert>
        )}
        <TextInput mb="md" label={t('signup.username')} autoComplete="username" {...form.getInputProps('username')} />
        <PasswordInput mb="md" label={t('signup.password')} autoComplete="new-password" {...form.getInputProps('password')} />
        <PasswordInput mb="lg" label={t('signup.confirm')} autoComplete="new-password" {...form.getInputProps('confirmPassword')} />
        <Button fullWidth type="submit">
          {t('signup.submit')}
        </Button>
        <Title order={5} ta="center" mt="md" fw={400}>
          {t('signup.haveAccount')}{' '}
          <Anchor component={Link} to="/login">
            {t('signup.login')}
          </Anchor>
        </Title>
      </Paper>
    </Box>
  )
}

export default SignupPage
