import { client } from '@/api'
import type { UploadProps } from 'antd'

export const customRequestFn: (prefix?: string) => UploadProps['customRequest'] =
  prefix =>
  async ({ onProgress, onSuccess, onError, file }) => {
    if (typeof file === 'string') {
      file = new Blob([file], { type: 'text/plain' })
    }
    const [fileName, ext] = file.name.split('.')
    const fixedFileName = `${fileName}-${Date.now()}${ext? `.${ext}` : ''}`
    const fullPath = `${(prefix || '').replace(/\/$/g, '')}/${fixedFileName}`
    const {
      error,
      data: url
    } = await client.get('/api/s3/presignedUrl', { query: { fileName: fullPath } })
    if (error) {
      onError?.(new Error('上传失败'))
    } else {
      const xhr = new XMLHttpRequest()
      xhr.open('PUT', url)
      xhr.setRequestHeader('Content-Type', file.type)
      xhr.onprogress = e => {
        onProgress?.({ percent: (e.loaded / e.total) * 100 })
      }
      xhr.onload = () => {
        if (xhr.status === 200) {
          onSuccess?.(fullPath)
        } else {
          onError?.(new Error(`${xhr.status}`))
        }
      }
      xhr.onerror = () => {
        onError?.(new Error('Network Error'))
      }
      xhr.send(file)
    }
  }
