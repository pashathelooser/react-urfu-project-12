import { useEffect } from 'react'
import {
  ActionIcon,
  AppShell,
  Box,
  Group,
  Paper,
  ScrollArea,
  Stack,
  Text,
  TextInput,
  Title,
} from '@mantine/core'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { getChannels, getMessages } from '../api.js'
import useAuthStore from '../stores/authStore.js'
import useUiStore from '../stores/uiStore.js'

const HomePage = () => {
  const token = useAuthStore((state) => state.token)
  const logout = useAuthStore((state) => state.logout)
  const currentChannelId = useUiStore((state) => state.currentChannelId)
  const setCurrentChannelId = useUiStore((state) => state.setCurrentChannelId)
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const { data: channels = [] } = useQuery({
    queryKey: ['channels'],
    queryFn: () => getChannels(token),
  })
  const { data: messages = [] } = useQuery({
    queryKey: ['messages'],
    queryFn: () => getMessages(token),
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
    queryClient.clear()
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
          <TextInput placeholder="Введите сообщение..." />
        </Stack>
      </AppShell.Main>
    </AppShell>
  )
}

export default HomePage
