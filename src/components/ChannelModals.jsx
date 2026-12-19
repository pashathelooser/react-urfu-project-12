import { Button, Group, Modal, Paper, Text, TextInput } from '@mantine/core'
import { useForm } from '@mantine/form'
import { notifications } from '@mantine/notifications'
import { useMutation } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { maskProfanity } from '../profanity.js'
import { createChannel, deleteChannel, renameChannel } from '../api.js'
import useChannels from '../hooks/useChannels.js'
import { useAuthStore } from '../stores/context.js'
import { useUiStore } from '../stores/context.js'

const useNameRules = () => {
  const { t } = useTranslation()
  return (isUnique) => (value) => {
    const trimmed = value.trim()
    if (!trimmed) {
      return t('channels.errors.required')
    }
    if (trimmed.length < 3 || trimmed.length > 20) {
      return t('channels.errors.length')
    }
    if (!isUnique(trimmed)) {
      return t('channels.errors.unique')
    }
    return null
  }
}

const CreateChannelModal = () => {
  const { t } = useTranslation()
  const token = useAuthStore((state) => state.token)
  const closeModal = useUiStore((state) => state.closeModal)
  const setCurrentChannelId = useUiStore((state) => state.setCurrentChannelId)
  const { data: channels = [] } = useChannels()
  const nameRules = useNameRules()

  const form = useForm({
    initialValues: { name: '' },
    validate: { name: nameRules((name) => !channels.some((channel) => channel.name === name)) },
  })

  const mutation = useMutation({
    mutationFn: (name) => createChannel(name, token),
    onSuccess: (channel) => {
      notifications.show({ color: 'green', title: t('common.success'), message: t('channels.created') })
      setCurrentChannelId(channel.id)
      closeModal()
    },
    onError: (error) => notifications.show({ color: 'red', title: t('common.error'), message: error.message }),
  })

  return (
    <Modal opened onClose={closeModal} title={t('channels.add')}>
      <Paper component="form" onSubmit={form.onSubmit((values) => mutation.mutate(maskProfanity(values.name.trim())))}>
        <TextInput label={t('channels.name')} autoFocus {...form.getInputProps('name')} />
        <Group justify="flex-end" mt="md">
          <Button variant="default" onClick={closeModal}>
            {t('common.cancel')}
          </Button>
          <Button type="submit" loading={mutation.isPending}>
            {t('common.submit')}
          </Button>
        </Group>
      </Paper>
    </Modal>
  )
}

const RenameChannelModal = ({ channel }) => {
  const { t } = useTranslation()
  const token = useAuthStore((state) => state.token)
  const closeModal = useUiStore((state) => state.closeModal)
  const { data: channels = [] } = useChannels()
  const nameRules = useNameRules()

  const form = useForm({
    initialValues: { name: channel.name },
    validate: {
      name: nameRules((name) => !channels.some((item) => item.name === name && item.id !== channel.id)),
    },
  })

  const mutation = useMutation({
    mutationFn: (name) => renameChannel(channel.id, name, token),
    onSuccess: () => {
      notifications.show({ color: 'green', title: t('common.success'), message: t('channels.renamed') })
      closeModal()
    },
    onError: (error) => notifications.show({ color: 'red', title: t('common.error'), message: error.message }),
  })

  return (
    <Modal opened onClose={closeModal} title={t('channels.modalRename')}>
      <Paper component="form" onSubmit={form.onSubmit((values) => mutation.mutate(maskProfanity(values.name.trim())))}>
        <TextInput label={t('channels.name')} autoFocus {...form.getInputProps('name')} />
        <Group justify="flex-end" mt="md">
          <Button variant="default" onClick={closeModal}>
            {t('common.cancel')}
          </Button>
          <Button type="submit" loading={mutation.isPending}>
            {t('common.submit')}
          </Button>
        </Group>
      </Paper>
    </Modal>
  )
}

const DeleteChannelModal = ({ channel }) => {
  const { t } = useTranslation()
  const token = useAuthStore((state) => state.token)
  const closeModal = useUiStore((state) => state.closeModal)

  const mutation = useMutation({
    mutationFn: () => deleteChannel(channel.id, token),
    onSuccess: () => {
      notifications.show({ color: 'green', title: t('common.success'), message: t('channels.deleted') })
      closeModal()
    },
    onError: (error) => notifications.show({ color: 'red', title: t('common.error'), message: error.message }),
  })

  return (
    <Modal opened onClose={closeModal} title={t('channels.modalDelete')}>
      <Text mb="md">{t('channels.confirm')}</Text>
      <Group justify="flex-end">
        <Button variant="default" onClick={closeModal}>
          {t('common.cancel')}
        </Button>
        <Button color="red" loading={mutation.isPending} onClick={() => mutation.mutate()}>
          {t('channels.delete')}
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
