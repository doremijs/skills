import '@unocss/reset/tailwind-compat.css'
import 'virtual:uno.css'

import App from './App'

import { createRoot } from 'react-dom/client'

createRoot(document.getElementById('root')!).render(
  <App />
)
