import { ActionIcon, Group, Menu, Paper, Stack, Text, Title } from '@mantine/core'
import { IconChevronDown, IconPlus } from '@tabler/icons-react'
import { useTranslation } from 'react-i18next'
import useChannels from '../hooks/useChannels.js'
import { useUiStore } from '../stores/context.js'

const ChannelsList = () => {
  const { t } = useTranslation()
  const { data: channels = [] } = useChannels()
  const currentChannelId = useUiStore((state) => state.currentChannelId)
  const setCurrentChannelId = useUiStore((state) => state.setCurrentChannelId)
  const openModal = useUiStore((state) => state.openModal)

  return (
    <>
      <Group justify="space-between" mb="md">
        <Title order={4}>{t('channels.title')}</Title>
        <ActionIcon aria-label={t('channels.add')} variant="subtle" color="blue" onClick={() => openModal({ type: 'create' })}>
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
                    <ActionIcon
                      aria-label={t('channels.actions')}
                      variant="subtle"
                      onClick={(event) => event.stopPropagation()}
                    >
                      <IconChevronDown size={16} />
                    </ActionIcon>
                  </Menu.Target>
                  <Menu.Dropdown>
                    <Menu.Item onClick={() => openModal({ type: 'rename', channel })}>
                      {t('channels.rename')}
                    </Menu.Item>
                    {channel.removable && (
                      <Menu.Item color="red" onClick={() => openModal({ type: 'delete', channel })}>
                        {t('channels.delete')}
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