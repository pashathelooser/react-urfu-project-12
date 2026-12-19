import { useQuery } from '@tanstack/react-query'
import { getChannels } from '../api.js'
import { useAuthStore } from '../stores/context.js'

const useChannels = () => {
  const token = useAuthStore((state) => state.token)
  return useQuery({
    queryKey: ['channels'],
    queryFn: () => getChannels(token),
  })
}

export default useChannels