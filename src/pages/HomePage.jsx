import { useEffect } from 'react'
import {
  ActionIcon,
  AppShell,
  Box,
  Group,
  Loader,
  Paper,
  ScrollArea,
  Stack,
  Text,
  TextInput,
  Title,
} from '@mantine/core'
import { useForm } from '@mantine/form'
import { notifications } from '@mantine/notifications'
import { IconArrowRight } from '@tabler/icons-react'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { createMessage, getChannels, getMessages } from '../api.js'
import useSocket from '../hooks/useSocket.js'
import useAuthStore from '../stores/authStore.js'
import useUiStore from '../stores/uiStore.js'

const HomePage = ({ socket }) => {
  const token = useAuthStore((state) => state.token)
  const username = useAuthStore((state) => state.username)
  const logout = useAuthStore((state) => state.logout)
  const currentChannelId = useUiStore((state) => state.currentChannelId)
  const setCurrentChannelId = useUiStore((state) => state.setCurrentChannelId)
  const navigate = useNavigate()

  useSocket(socket)

  const messageForm = useForm({
    initialValues: { body: '' },
    validate: {
      body: (value) => (value.trim() ? null : 'Message cannot be empty'),
    },
  })

  const { data: channels = [], isLoading: isChannelsLoading } = useQuery({
    queryKey: ['channels'],
    queryFn: () => getChannels(token),
  })
  const { data: messages = [], isLoading: isMessagesLoading } = useQuery({
    queryKey: ['messages'],
    queryFn: () => getMessages(token),
  })

  const createMessageMutation = useMutation({
    mutationFn: (body) => createMessage({ body, channelId: currentChannelId, username }, token),
    onSuccess: () => messageForm.reset(),
    onError: (error) => {
      notifications.show({ color: 'red', title: 'Ошибка', message: error.message })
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

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <AppShell header={{ height: 50 }} navbar={{ width: 300, breakpoint: 'sm' }} padding="0">
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between">
          <Title order={3}>Hexlet Chat</Title>
          <ActionIcon variant="outline" onClick={handleLogout}>
            Выйти
          </ActionIcon>
        </Group>
      </AppShell.Header>
      <AppShell.Navbar p="md">
        <Title order={4} mb="md">
          Каналы
        </Title>
        <Stack gap={4}>
          {channels.map((channel) => (
            <Paper
              key={channel.id}
              p="xs"
              radius="sm"
              bg={channel.id === currentChannelId ? 'gray.1' : undefined}
              style={{ cursor: 'pointer' }}
              onClick={() => setCurrentChannelId(channel.id)}
            >
              <Text fw={700}>{`# ${channel.name}`}</Text>
            </Paper>
          ))}
        </Stack>
      </AppShell.Navbar>
      <AppShell.Main>
        <Stack h="100%" p="md" gap="md">
          <Paper withBorder p="md" radius="sm">
            <Text fw={700}>{`# ${currentChannel?.name ?? ''}`}</Text>
            <Text c="dimmed" size="sm">
              {`${channelMessages.length} сообщений`}
            </Text>
          </Paper>
          <ScrollArea flex={1}>
            {(isChannelsLoading || isMessagesLoading) && <Loader />}
            <Stack gap="xs">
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
          <Box component="form" onSubmit={messageForm.onSubmit((values) => createMessageMutation.mutate(values.body))}>
            <TextInput
              placeholder="Введите сообщение..."
              rightSection={
                <ActionIcon type="submit" variant="outline" loading={createMessageMutation.isPending}>
                  <IconArrowRight size={16} />
                </ActionIcon>
              }
              {...messageForm.getInputProps('body')}
            />
          </Box>
        </Stack>
      </AppShell.Main>
    </AppShell>
  )
}

export default HomePage