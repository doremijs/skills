# 错误处理与全局通知

## 全局通知
**禁止**直接使用 UI 组件库（如 antd）的原生 `message`，必须使用统一封装的 `msg`。
```ts
import { msg } from '@/components/GlobalMessage'
msg.success('操作成功')
msg.error('操作失败')
```

## 全局错误捕获
1. **ErrorBoundary**：在 `layouts/` 级别包裹，防止单个组件崩溃导致整页白屏。
2. **API 拦截**：在 `client` 内部统一处理 401 (跳转登录)、403 (无权权限)、500 等通用状态。

## 安全提示
- 生产环境严禁通过 `console.log` 泄露后端接口地址及原始数据。
- 敏感数据展示应进行脱敏处理。
