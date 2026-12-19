import './sentry.js'
import './i18n.js'
import { MantineProvider } from '@mantine/core'
import { Notifications } from '@mantine/notifications'
import '@mantine/core/styles.css'
import '@mantine/notifications/styles.css'
import { AuthStoreContext, UiStoreContext } from './stores/context.js'
import { createAuthStore } from './stores/authStore.js'
import { createUiStore } from './stores/uiStore.js'
import { QueryClientProvider } from '@tanstack/react-query'
import { QueryClient } from '@tanstack/react-query'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'

const init = async (socket) => {
  const authStore = createAuthStore()
  const uiStore = createUiStore()
  const queryClient = new QueryClient()

  return (
    <MantineProvider>
      <Notifications position="bottom-right" />
      <AuthStoreContext.Provider value={authStore}>
        <UiStoreContext.Provider value={uiStore}>
          <QueryClientProvider client={queryClient}>
            <BrowserRouter>
              <App socket={socket} />
            </BrowserRouter>
          </QueryClientProvider>
        </UiStoreContext.Provider>
      </AuthStoreContext.Provider>
    </MantineProvider>
  )
}

export default init
