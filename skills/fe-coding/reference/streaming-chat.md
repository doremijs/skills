# 流式对话 (Streaming Chat) 实现

## 核心方案
利用 `fetch` 的 `ReadableStream` 配合 `text-decoder` 处理 LLM 实时响应。

## 示例实现
```ts
const [content, setContent] = useState('')

const handleSend = async () => {
  const response = await fetch('/api/chat/stream', {
    method: 'POST',
    body: JSON.stringify({ message: 'hello' }),
  })

  const reader = response.body?.getReader()
  const decoder = new TextDecoder()

  while (true) {
    const { done, value } = await reader!.read()
    if (done) break

    const chunk = decoder.decode(value, { stream: true })
    // 处理不同格式的 chunk (如 SSE 或 raw text)
    setContent(prev => prev + chunk)
  }
}
```

## 交互细节
1. **自动滚动**：对话更新时，若用户接近底部则自动滚动，若用户正在往上滚动则停止自动跳转。
2. **停止生成**：使用 `AbortController` 来断开请求连接。
3. **Markdown 渲染**：使用 `react-markdown` 配合 `remark-gfm` 指令。
