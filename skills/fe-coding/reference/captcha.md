# 验证码开发场景

## 短信验证码 (SendCode)

### 使用模板组件

项目已提供现成的 SendCode 组件，位于 `skills/fe-coding/templates/web/components/SendCode/index.tsx`。

使用时直接复制组件到项目 `src/components/SendCode/index.tsx`：

```tsx
import SendCode from '@/components/SendCode'
import { useRequest } from 'ahooks'
import { client } from '@/api'
import { useState } from 'react'

const RegisterForm = () => {
  const [phone, setPhone] = useState('')

  // 发送验证码
  const sendCodeRequest = useRequest(
    async () => {
      const { error } = await client.post('/api/v1/sms/send', {
        body: { phone }
      })
      return !error
    },
    { manual: true }
  )

  return (
    <div>
      <input
        type="text"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="请输入手机号"
      />

      <SendCode
        onSend={sendCodeRequest.run}
        className="ml-2"
      />
    </div>
  )
}
```

### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `onSend` | `() => Promise<boolean>` | 必填 | 发送验证码函数，返回 true 表示成功 |
| `className` | `string` | - | 额外的 CSS 类名 |

### 特性

- 自动 60 秒倒计时
- 发送成功后开始倒计时
- 倒计时期间按钮禁用
- 支持自定义发送逻辑
