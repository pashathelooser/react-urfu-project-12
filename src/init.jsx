import './sentry.js'
import './i18n.js'
import { MantineProvider } from '@mantine/core'
import { Notifications } from '@mantine/notifications'
import '@mantine/core/styles.css'
import '@mantine/notifications/styles.css'
import { QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { queryClient } from './queryClient.js'

const init = async (socket) => (
  <MantineProvider>
    <Notifications position="bottom-right" />
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <App socket={socket} />
      </BrowserRouter>
    </QueryClientProvider>
  </MantineProvider>
)

export default init
