import { useEffect } from 'react'
import { useQueryClient } from '@tanstack/react-query'

const useSocket = (socket) => {
  const queryClient = useQueryClient()

  useEffect(() => {
    if (!socket || typeof socket.on !== 'function') {
      return undefined
    }
    const onNewChannel = (channel) =>
      queryClient.setQueryData(['channels'], (prev) => (prev === undefined ? prev : [...prev, channel]))
    const onRenameChannel = (channel) =>
      queryClient.setQueryData(['channels'], (prev) =>
        prev === undefined ? prev : prev.map((item) => (item.id === channel.id ? channel : item)),
      )
    const onRemoveChannel = ({ id }) => {
      queryClient.setQueryData(['channels'], (prev) => (prev === undefined ? prev : prev.filter((item) => item.id !== id)))
      queryClient.setQueryData(['messages'], (prev) => (prev === undefined ? prev : prev.filter((item) => item.channelId !== id)))
    }
    const onNewMessage = (message) =>
      queryClient.setQueryData(['messages'], (prev) => (prev === undefined ? prev : [...prev, message]))
    const onRenameMessage = (message) =>
      queryClient.setQueryData(['messages'], (prev) =>
        prev === undefined ? prev : prev.map((item) => (item.id === message.id ? message : item)),
      )
    const onRemoveMessage = ({ id }) =>
      queryClient.setQueryData(['messages'], (prev) => (prev === undefined ? prev : prev.filter((item) => item.id !== id)))

    const handlers = [
      ['newChannel', onNewChannel],
      ['renameChannel', onRenameChannel],
      ['removeChannel', onRemoveChannel],
      ['newMessage', onNewMessage],
      ['renameMessage', onRenameMessage],
      ['removeMessage', onRemoveMessage],
    ]
    handlers.forEach(([event, fn]) => socket.on(event, fn))
    return () => handlers.forEach(([event, fn]) => socket.off?.(event, fn))
  }, [socket, queryClient])
}

export default useSocket
