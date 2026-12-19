import { MantineProvider } from '@mantine/core'
import '@mantine/core/styles.css'
import { QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { queryClient } from './queryClient.js'

const init = async (socket) => (
  <MantineProvider>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <App socket={socket} />
      </BrowserRouter>
    </QueryClientProvider>
  </MantineProvider>
)

export default init
