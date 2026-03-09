# 工具函数与通用场景

## 深度克隆 (deepClone)

### 使用模板函数

项目已提供现成的 deepClone 函数，位于 `skills/fe-coding/templates/web/utils/clone.ts`。

使用时直接复制到项目 `src/utils/clone.ts`：

```ts
import { deepClone } from '@/utils/clone'

const original = { a: 1, b: { c: 2 } }
const cloned = deepClone(original)

// 修改克隆对象不影响原对象
cloned.b.c = 3
console.log(original.b.c) // 2
```

## S3 文件上传 (customRequest)

### 使用模板函数

项目已提供 Ant Design Upload 组件的 S3 上传适配器，位于 `skills/fe-coding/templates/web/utils/upload.ts`。

使用时直接复制到项目 `src/utils/upload.ts`：

```tsx
import { Upload } from 'antd'
import { customRequestFn } from '@/utils/upload'

const S3Upload = () => {
  return (
    <Upload
      customRequest={customRequestFn('uploads/avatars')}
      accept="image/*"
    >
      <button>上传图片</button>
    </Upload>
  )
}
```

### 参数说明

| 参数 | 类型 | 说明 |
|------|------|------|
| `prefix` | `string` | S3 存储路径前缀 |

### 功能特性

- 自动获取 presigned URL
- 使用 XHR 直传 S3
- 支持进度回调
- 自动生成唯一文件名（添加时间戳）
