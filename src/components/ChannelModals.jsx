import { Button, Group, Modal, Paper, Text, TextInput } from '@mantine/core'
import { useForm } from '@mantine/form'
import { notifications } from '@mantine/notifications'
import { useMutation } from '@tanstack/react-query'
import { createChannel, deleteChannel, renameChannel } from '../api.js'
import useChannels from '../hooks/useChannels.js'
import useAuthStore from '../stores/authStore.js'
import useUiStore from '../stores/uiStore.js'

const nameRules = (isUnique) => (value) => {
  const trimmed = value.trim()
  if (!trimmed) {
    return 'Name is required'
  }
  if (trimmed.length < 3 || trimmed.length > 20) {
    return 'Name length must be from 3 to 20 characters'
  }
  if (!isUnique(trimmed)) {
    return 'Name must be unique'
  }
  return null
}

const CreateChannelModal = () => {
  const token = useAuthStore((state) => state.token)
  const closeModal = useUiStore((state) => state.closeModal)
  const setCurrentChannelId = useUiStore((state) => state.setCurrentChannelId)
  const { data: channels = [] } = useChannels()

  const form = useForm({
    initialValues: { name: '' },
    validate: { name: nameRules((name) => !channels.some((channel) => channel.name === name)) },
  })

  const mutation = useMutation({
    mutationFn: (name) => createChannel(name, token),
    onSuccess: (channel) => {
      notifications.show({ color: 'green', title: 'Успех', message: 'Канал создан' })
      setCurrentChannelId(channel.id)
      closeModal()
    },
    onError: (error) => notifications.show({ color: 'red', title: 'Ошибка', message: error.message }),
  })

  return (
    <Modal opened onClose={closeModal} title="Добавить канал">
      <Paper component="form" onSubmit={form.onSubmit((values) => mutation.mutate(values.name.trim()))}>
        <TextInput label="Имя канала" autoFocus {...form.getInputProps('name')} />
        <Group justify="flex-end" mt="md">
          <Button variant="default" onClick={closeModal}>
            Отменить
          </Button>
          <Button type="submit" loading={mutation.isPending}>
            Отправить
          </Button>
        </Group>
      </Paper>
    </Modal>
  )
}

const RenameChannelModal = ({ channel }) => {
  const token = useAuthStore((state) => state.token)
  const closeModal = useUiStore((state) => state.closeModal)
  const { data: channels = [] } = useChannels()

  const form = useForm({
    initialValues: { name: channel.name },
    validate: {
      name: nameRules((name) => !channels.some((item) => item.name === name && item.id !== channel.id)),
    },
  })

  const mutation = useMutation({
    mutationFn: (name) => renameChannel(channel.id, name, token),
    onSuccess: () => {
      notifications.show({ color: 'green', title: 'Успех', message: 'Канал переименован' })
      closeModal()
    },
    onError: (error) => notifications.show({ color: 'red', title: 'Ошибка', message: error.message }),
  })

  return (
    <Modal opened onClose={closeModal} title="Переименовать канал">
      <Paper component="form" onSubmit={form.onSubmit((values) => mutation.mutate(values.name.trim()))}>
        <TextInput label="Имя канала" autoFocus {...form.getInputProps('name')} />
        <Group justify="flex-end" mt="md">
          <Button variant="default" onClick={closeModal}>
            Отменить
          </Button>
          <Button type="submit" loading={mutation.isPending}>
            Отправить
          </Button>
        </Group>
      </Paper>
    </Modal>
  )
}

const DeleteChannelModal = ({ channel }) => {
  const token = useAuthStore((state) => state.token)
  const closeModal = useUiStore((state) => state.closeModal)

  const mutation = useMutation({
    mutationFn: () => deleteChannel(channel.id, token),
    onSuccess: () => {
      notifications.show({ color: 'green', title: 'Успех', message: 'Канал удалён' })
      closeModal()
    },
    onError: (error) => notifications.show({ color: 'red', title: 'Ошибка', message: error.message }),
  })

  return (
    <Modal opened onClose={closeModal} title="Удалить канал">
      <Text mb="md">Уверены?</Text>
      <Group justify="flex-end">
        <Button variant="default" onClick={closeModal}>
          Отменить
        </Button>
        <Button color="red" loading={mutation.isPending} onClick={() => mutation.mutate()}>
          Удалить
        </Button>
      </Group>
    </Modal>
  )
}

const ChannelModals = () => {
  const modal = useUiStore((state) => state.modal)

  if (!modal) {
    return null
  }
  if (modal.type === 'create') {
    return <CreateChannelModal />
  }
  if (modal.type === 'rename') {
    return <RenameChannelModal channel={modal.channel} />
  }
  return <DeleteChannelModal channel={modal.channel} />
}

export default ChannelModals