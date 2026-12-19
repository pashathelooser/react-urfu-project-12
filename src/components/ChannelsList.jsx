import { ActionIcon, Group, Menu, Paper, Stack, Text, Title } from '@mantine/core'
import { IconChevronDown, IconPlus } from '@tabler/icons-react'
import useChannels from '../hooks/useChannels.js'
import useUiStore from '../stores/uiStore.js'

const ChannelsList = () => {
  const { data: channels = [] } = useChannels()
  const currentChannelId = useUiStore((state) => state.currentChannelId)
  const setCurrentChannelId = useUiStore((state) => state.setCurrentChannelId)
  const openModal = useUiStore((state) => state.openModal)

  return (
    <>
      <Group justify="space-between" mb="md">
        <Title order={4}>Каналы</Title>
        <ActionIcon aria-label="Добавить канал" variant="subtle" color="blue" onClick={() => openModal({ type: 'create' })}>
          <IconPlus size={18} />
        </ActionIcon>
      </Group>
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
            <Group justify="space-between" wrap="nowrap">
              <Text fw={700} lineClamp={1}>
                {`# ${channel.name}`}
              </Text>
              {channel.id === currentChannelId && (
                <Menu position="bottom-start">
                  <Menu.Target>
                    <ActionIcon aria-label="Действия с каналом" variant="subtle" onClick={(event) => event.stopPropagation()}>
                      <IconChevronDown size={16} />
                    </ActionIcon>
                  </Menu.Target>
                  <Menu.Dropdown>
                    <Menu.Item onClick={() => openModal({ type: 'rename', channel })}>Переименовать</Menu.Item>
                    {channel.removable && (
                      <Menu.Item color="red" onClick={() => openModal({ type: 'delete', channel })}>
                        Удалить
                      </Menu.Item>
                    )}
                  </Menu.Dropdown>
                </Menu>
              )}
            </Group>
          </Paper>
        ))}
      </Stack>
    </>
  )
}

export default ChannelsList