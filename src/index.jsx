import { createRoot } from 'react-dom/client'
import { io } from 'socket.io-client'
import init from './init.jsx'

const socket = io()

init(socket).then((element) => {
  const root = createRoot(document.getElementById('root'))
  root.render(element)
})
