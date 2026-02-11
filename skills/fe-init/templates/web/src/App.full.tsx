import { useEffect, useState } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { useNavigate, useLocation } from 'react-router-dom'
import { ConfigProvider, Spin } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import { Suspense } from 'react'
import { useRoutes } from 'react-router'
import { useAuth } from '@/store/useAuth'
import { GlobalHistory } from '@/components/GlobalHistory'
import { GlobalMessage } from '@/components/GlobalMessage'
import routes from '~react-pages'

console.info('routes', routes)

const AppRoutes = () => {
  return (
    <Suspense fallback={<Spin size="large" fullscreen />}>
      {useRoutes(routes)}
    </Suspense>
  )
}

const _App = () => {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const {
    ready,
    computed: { logged }
  } = useAuth()

  useEffect(() => {
    if (ready) {
      if (!logged && pathname !== '/auth/login') {
        navigate('/auth/login', { replace: true })
      }
    }
  }, [ready, logged, pathname, navigate])

  return <AppRoutes />
}

function App() {
  const { init: initAuth } = useAuth()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    Promise.all([initAuth()])
      .catch(() => {})
      .then(() => {
        setReady(true)
      })
  }, [])

  return (
    <BrowserRouter>
      <GlobalHistory />
      <GlobalMessage />
      <ConfigProvider
        locale={zhCN}
        theme={{
          token: {
            colorPrimary: AppTheme.primaryColor
          }
        }}>
        {ready ? <_App /> : <Spin size="large" fullscreen />}
      </ConfigProvider>
    </BrowserRouter>
  )
}

export default App
