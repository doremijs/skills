# 用户认证相关场景

## 修改密码与退出登录

### 使用模板组件

项目已提供现成的 UserMenuDropdown 组件，位于 `skills/fe-coding/templates/web/components/UserMenuDropdown/index.tsx`。

使用时直接复制组件到项目：

```bash
cp -r skills/fe-coding/templates/web/components/UserMenuDropdown /path/to/project/src/components/
```

### 组件使用

```tsx
import UserMenuDropdown from '@/components/UserMenuDropdown'

const UserAvatar = () => {
  return (
    <UserMenuDropdown>
      <img src="/avatar.png" alt="用户头像" />
    </UserMenuDropdown>
  )
}
```

### 功能

- 修改密码弹窗
- 退出登录
- 下拉菜单形式

### 密码验证规则

修改密码时包含以下验证：

| 规则 | 说明 |
|------|------|
| 必填 | 旧密码、新密码、确认密码 |
| 长度 | 最少 8 位 |
| 复杂度 | 必须包含大写字母、小写字母、特殊字符 |
| 一致性 | 两次输入的新密码必须一致 |

### 自定义使用

如需单独使用修改密码功能，参考组件内的 Form 配置：

```tsx
import { Form, Input, Modal } from 'antd'

const ChangePasswordModal = ({ open, onClose }) => {
  const [form] = Form.useForm()

  return (
    <Modal title="修改密码" open={open} onOk={() => form.submit()} onCancel={onClose}>
      <Form form={form} layout="vertical">
        <Form.Item name="oldPassword" label="旧密码" rules={[{ required: true }]}>
          <Input.Password />
        </Form.Item>
        <Form.Item
          name="newPassword"
          label="新密码"
          rules={[
            { required: true },
            {
              pattern: /^(?=.*[A-Z])(?=.*[a-z])(?=.*[!@#$%^&*()_+\-=[\]{};':\"\\|,.<>/?]).{8,}$/,
              message: '密码中必须包含大小写字母和特殊字符，密码不能小于8位'
            }
          ]}
        >
          <Input.Password />
        </Form.Item>
        <Form.Item
          name="confirmPassword"
          label="确认新密码"
          dependencies={['newPassword']}
          rules={[
            { required: true },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue('newPassword') === value) {
                  return Promise.resolve()
                }
                return Promise.reject(new Error('两次密码输入不一致'))
              }
            })
          ]}
        >
          <Input.Password />
        </Form.Item>
      </Form>
    </Modal>
  )
}
```
