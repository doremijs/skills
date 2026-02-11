import { Suspense } from 'react'
import { useRoutes } from 'react-router'
import { BrowserRouter } from 'react-router-dom'
import routes from '~react-pages'

console.info('routes', routes)

const AppRoutes = () => {
  return <Suspense fallback={<div>Loading...</div>}>{useRoutes(routes)}</Suspense>
}

export default function() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}