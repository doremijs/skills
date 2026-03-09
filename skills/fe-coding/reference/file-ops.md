# 文件操作：上传与下载

## S3/MinIO 直传 (推荐)

### 公共函数实现

在 `src/lib/s3-upload.ts` 中创建公共上传函数：

```ts
interface UploadProgress {
  percent: number
}

interface UploadOptions {
  file: File
  presignedUrl: string
  onProgress?: (progress: UploadProgress) => void
}

export function uploadToS3({ file, presignedUrl, onProgress }: UploadOptions): Promise<string> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest()
    xhr.open('PUT', presignedUrl, true)

    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable && onProgress) {
        onProgress({ percent: Math.round((e.loaded / e.total) * 100) })
      }
    }

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        // 从 presignedUrl 中提取文件地址
        const url = presignedUrl.split('?')[0]
        resolve(url)
      } else {
        reject(new Error(`文件上传失败，HTTP ${xhr.status}`))
      }
    }

    xhr.onerror = () => reject(new Error('网络错误，上传失败'))
    xhr.send(file)
  })
}
```

### 使用示例

```tsx
import { useRequest } from 'ahooks'
import { client } from '@/api'
import { uploadToS3 } from '@/lib/s3-upload'

const FileUpload = () => {
  const uploadRequest = useRequest(
    async (file: File) => {
      // 1. 获取 presignedUrl
      const { error, data } = await client.post('/api/v1/upload/presign', {
        body: {
          filename: file.name,
          contentType: file.type
        }
      })

      if (error || !data?.url) {
        throw new Error('获取上传地址失败')
      }

      // 2. 直传到 S3
      const url = await uploadToS3({
        file,
        presignedUrl: data.url,
        onProgress: ({ percent }) => {
          console.log(`上传进度: ${percent}%`)
        }
      })

      return url
    },
    {
      manual: true
    }
  )

  return (
    <input
      type="file"
      onChange={(e) => {
        const file = e.target.files?.[0]
        if (file) {
          uploadRequest.run(file)
        }
      }}
    />
  )
}
```

## 普通上传

使用 `FormData` 封装：

```ts
const formData = new FormData()
formData.append('file', file)
await client.post('/api/upload', { body: formData })
```

## 文件保存/导出

### 下载文件
使用 `file-saver` 库：

```ts
import { saveAs } from 'file-saver'

saveAs(blob, 'filename.ext')
// 或直接下载 URL
saveAs(url, 'filename.ext')
```

### 流式下载大文件

```tsx
const downloadRequest = useRequest(
  async () => {
    const { error, data } = await client.get('/api/v1/export', {
      query: { format: 'xlsx' }
    })
    // data 是 Response 对象
    if (!error && data instanceof Response) {
      const blob = await data.blob()
      saveAs(blob, `export-${Date.now()}.xlsx`)
    }
  },
  {
    manual: true
  }
)
```

### 按钮状态
下载过程中按钮应设为 `loading`，防止重复点击：

```tsx
<Button
  onClick={() => downloadRequest.run()}
  loading={downloadRequest.loading}
  disabled={downloadRequest.loading}
>
  导出
</Button>
```
