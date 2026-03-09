# API 请求最佳实践

## 工具选择
- 核心请求库：基于配置的 `client`（Fetch的封装）
- 状态管理：`ahooks` 的 `useRequest`

## 基本用法
```ts
import { useRequest } from 'ahooks'
import { client } from '@/api'

const { data, loading, error } = useRequest(async () => {
  const { error, data } = await client.get('/api/v1/user', {
    query: { status: 'active' }
  })
  if (error) throw new Error(error.message)
  return data
})
```

## 参数说明
- `params`: 路径参数（如 `/api/:id`）。
- `query`: URL 查询参数。
- `body`: Post/Put 请求体（JSON 或 FormData）。

## 进阶配置
1. **手动执行**：使用 `{ manual: true }` 配合 `run/runAsync`。
2. **依赖刷新**：`{ refreshDeps: [variable] }` 当变量改变时自动重求。
3. **数据缓存**：`{ cacheKey: 'unique_key', staleTime: 300000 }` 避免频繁请求。
4. **轮询**：`{ pollingInterval: 5000 }`。

## 注意事项
- 接口类型定义必须通过 `npm run gen:sdk` 从 `src/api/schema.ts` 自动生成。
- 严禁手动定义已在 OpenAPI 文档中存在的接口类型。
