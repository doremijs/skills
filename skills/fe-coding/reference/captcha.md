# 验证码开发场景

## useCaptcha Hook

```ts
// src/hooks/useCaptcha.ts
import { useRequest } from 'ahooks'
import { client } from '@/api'
import { useState } from 'react'

export const useCaptcha = () => {
  const [captchaId, setCaptchaId] = useState('')

  // 获取验证码
  const { data: captchaImage, run: fetchCaptcha } = useRequest(
    async () => {
      const { error, data } = await client.get('/api/v1/captcha')
      if (!error && data) {
        setCaptchaId(data.id)
        return `data:image/svg+xml;base64,${data.image}`
      }
      return ''
    },
    {
      manual: false
    }
  )

  return {
    captchaImage,
    captchaId,
    refreshCaptcha: fetchCaptcha
  }
}
```

## 使用示例

```tsx
import { useCaptcha } from '@/hooks/useCaptcha'
import { useRequest } from 'ahooks'
import { client } from '@/api'
import { useState } from 'react'

const LoginForm = () => {
  const { captchaImage, captchaId, refreshCaptcha } = useCaptcha()
  const [captchaCode, setCaptchaCode] = useState('')

  // 登录请求（验证码在登录时一起验证）
  const { run: login, loading } = useRequest(
    async () => {
      const { error } = await client.post('/api/v1/login', {
        body: {
          username: 'xxx',
          password: 'xxx',
          captchaId,
          captchaCode
        }
      })
      if (error) {
        // 登录失败时刷新验证码
        refreshCaptcha()
      }
      return !error
    },
    { manual: true }
  )

  return (
    <div>
      <input type="text" placeholder="用户名" />
      <input type="password" placeholder="密码" />

      {/* 验证码 */}
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={captchaCode}
          onChange={(e) => setCaptchaCode(e.target.value)}
          placeholder="请输入验证码"
          className="border rounded px-2 py-1"
        />
        <img
          src={captchaImage}
          alt="验证码"
          className="cursor-pointer border rounded"
          onClick={refreshCaptcha}
        />
      </div>

      <button onClick={login} disabled={loading}>
        登录
      </button>
    </div>
  )
}
```

## 注意事项

1. 验证码与登录/注册请求一起提交，不需要单独验证接口
2. 点击验证码图片应该刷新验证码
3. 登录失败时建议自动刷新验证码
