import { client } from '@/api'
import { create } from 'zustand'
import { globalNavigate } from '@/components/GlobalHistory'
import { getAccessToken, setAccessToken, clearToken } from './token'

type UserType = any
export type LoginForm = { username: string, password: string }

export type AuthState = {
  user: UserType | null
  ready: boolean
  loading: boolean
  computed: {
    logged: boolean
    role: 'admin' | 'user'
  }
  init: () => Promise<void>
  // 注释部分保留，方便用户后续使用
  // register: (args: RegisterForm) => Promise<boolean>
  login: (args: LoginForm) => Promise<UserType | null>
  logout: () => void
  refreshMe: () => Promise<UserType | null>
}

async function fetchMe() {
  const { error, data } = await client.get('/api/profile')
  return { user: data, error }
}

function onExpired() {
  clearToken()
  // 如果引入 antd,使用 globalNavigate，如果没有则使用 location.href = '/auth/login'
  globalNavigate('/auth/login', { replace: true })
}

export const useAuth = create<AuthState>((set, get) => ({
  user: null,
  ready: false,
  loading: false,
  computed: {
    get logged() {
      return !!get().user
    },
    get role() {
      return get().user?.role ?? 'user'
    }
  },
  async init() {
    if (get().loading) return
    set({ loading: true })
    const accessToken = getAccessToken()
    if (accessToken) {
      const { user } = await fetchMe()
      set({ user })
    }
    set({ loading: false, ready: true })
  },
  // 注释部分保留，方便用户后续使用
  // async register(args) {
  //   const { error, data } = await client.post('/api/register', { body: args })
  //   if (!error) {
  //     setAccessToken(data.token)
  //     const { user } = await fetchMe()
  //     set({ user })
  //     return !!user
  //   }
  //   return false
  // },
  async login(args) {
    const { error, data } = await client.post('/api/login', { body: args })
    if (!error) {
      setAccessToken(data.token)
      const { user } = await fetchMe()
      set({ user })
      return user
    }
    return null
  },
  async refreshMe() {
    const { user } = await fetchMe()
    set({ user })
    if (!user) {
      onExpired()
    }
    return user
  },
  logout() {
    set({ user: null })
    onExpired()
  }
}))
