import { useEffect } from 'react'
import {
  ActionIcon,
  AppShell,
  Box,
  Loader,
  Paper,
  ScrollArea,
  Stack,
  Text,
  TextInput,
} from '@mantine/core'
import { useForm } from '@mantine/form'
import { notifications } from '@mantine/notifications'
import { IconArrowRight } from '@tabler/icons-react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { Navigate } from 'react-router-dom'
import { maskProfanity } from '../profanity.js'
import ChannelsList from '../components/ChannelsList.jsx'
import ChannelModals from '../components/ChannelModals.jsx'
import Header from '../components/Header.jsx'
import { createMessage, getMessages } from '../api.js'
import useChannels from '../hooks/useChannels.js'
import useSocket from '../hooks/useSocket.js'
import { useAuthStore } from '../stores/context.js'
import { useUiStore } from '../stores/context.js'

const HomePage = ({ socket }) => {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const token = useAuthStore((state) => state.token)
  const username = useAuthStore((state) => state.username)
  const currentChannelId = useUiStore((state) => state.currentChannelId)
  const setCurrentChannelId = useUiStore((state) => state.setCurrentChannelId)

  useSocket(socket)

  const messageForm = useForm({
    initialValues: { body: '' },
    validate: {
      body: (value) => (value.trim() ? null : t('chat.emptyBody')),
    },
  })

  const { data: channels = [], isError: isChannelsError } = useChannels()
  const { data: messages = [], isLoading: isMessagesLoading, isError: isMessagesError } = useQuery({
    queryKey: ['messages'],
    queryFn: () => getMessages(token),
  })

  useEffect(() => {
    const onOffline = () => {
      notifications.show({ color: 'red', title: t('common.error'), message: t('notifications.networkError') })
    }
    window.addEventListener('offline', onOffline)
    return () => window.removeEventListener('offline', onOffline)
  }, [t])

  useEffect(() => {
    if (isMessagesError || isChannelsError) {
      notifications.show({ color: 'red', title: t('common.error'), message: t('notifications.loadError') })
    }
  }, [isMessagesError, isChannelsError, t])

  const createMessageMutation = useMutation({
    mutationFn: (body) => createMessage({ body, channelId: currentChannelId, username }, token),
    onSuccess: (message) => {
      queryClient.setQueryData(['messages'], (prev) =>
        prev === undefined || prev.some((item) => item.id === message.id)
          ? prev
          : [...prev, message],
      )
      messageForm.reset()
    },
    onError: (error) => {
      notifications.show({ color: 'red', title: t('common.error'), message: error.message })
    },
  })

  useEffect(() => {
    if (channels.length === 0) {
      return
    }
    const exists = channels.some((channel) => channel.id === currentChannelId)
    if (!exists) {
      setCurrentChannelId(channels[0].id)
    }
  }, [channels, currentChannelId, setCurrentChannelId])

  const currentChannel = channels.find((channel) => channel.id === currentChannelId)
  const channelMessages = messages.filter((message) => message.channelId === currentChannelId)

  if (!token) {
    return <Navigate to="/login" replace />
  }

  return (
    <AppShell header={{ height: 50 }} navbar={{ width: 300, breakpoint: 'sm' }} padding="0">
      <AppShell.Header>
        <Header />
      </AppShell.Header>
      <AppShell.Navbar p="md">
        <ChannelsList />
      </AppShell.Navbar>
      <AppShell.Main>
        <Stack h="100%" p="md" gap="md">
          <Paper withBorder p="md" radius="sm">
            <Text fw={700} lineClamp={1}>
              {`# ${currentChannel?.name ?? ''}`}
            </Text>
            <Text c="dimmed" size="sm">
              {t('chat.messagesCount', { count: channelMessages.length })}
            </Text>
          </Paper>
          <ScrollArea flex={1}>
            <Stack gap="xs">
              {isMessagesLoading && <Loader />}
              {channelMessages.map((message) => (
                <Box key={message.id}>
                  <Text fw={700} size="sm">
                    {message.username}
                  </Text>
                  <Text>{message.body}</Text>
                </Box>
              ))}
            </Stack>
          </ScrollArea>
          <Box
            component="form"
            onSubmit={messageForm.onSubmit((values) => {
              if (currentChannelId) {
                createMessageMutation.mutate(maskProfanity(values.body))
              }
            })}
          >
            <TextInput
              placeholder={t('chat.placeholder')}
              aria-label={t('chat.newMessage')}
              rightSection={
                <ActionIcon aria-label={t('chat.send')} type="submit" variant="outline" loading={createMessageMutation.isPending}>
                  <IconArrowRight size={16} />
                </ActionIcon>
              }
              {...messageForm.getInputProps('body')}
            />
          </Box>
        </Stack>
      </AppShell.Main>
      <ChannelModals />
    </AppShell>
  )
}

export default HomePage
