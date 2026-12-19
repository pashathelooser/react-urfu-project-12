import { MantineProvider } from '@mantine/core'
import '@mantine/core/styles.css'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'

const init = async (socket) => (
  <MantineProvider>
    <BrowserRouter>
      <App socket={socket} />
    </BrowserRouter>
  </MantineProvider>
)

export default init
