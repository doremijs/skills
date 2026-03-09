# 录音与语音处理 (STT/TTS)

## 架构设计

本项目的音频功能采用 **Pipeline 模式**设计，参考 [audio.md](../audio.md) 中的架构方案。

### 核心概念

```
Input  ->  Processor  ->  Output
```

| 类型 | 说明 | 示例 |
|------|------|------|
| **Input** | 数据来源 | `mic` (麦克风) / `file` (音频文件) / `text` (文本) |
| **Processor** | 处理器 | `upload` / `asr` (语音识别) / `tts` (语音合成) / `llm` |
| **Output** | 输出方式 | `file` / `stream` / `speaker` / `websocket` |

### Audio SDK 目录结构

```
src/lib/audio/
├── recorder/           # 录音模块
│   ├── mic.ts         # 麦克风录音
│   └── file.ts        # 文件录音
├── stream/            # 流处理
│   ├── pcm_stream.ts  # PCM 流
│   └── opus_stream.ts # Opus 编码流
├── processors/        # 处理器
│   ├── asr.ts         # 语音识别
│   ├── tts.ts         # 语音合成
│   └── upload.ts      # 上传处理
└── output/            # 输出模块
    ├── speaker.ts     # 音频播放
    └── websocket.ts   # WebSocket 输出
```

## 统一 Processor 接口

```ts
interface Processor<I, O> {
  start(): Promise<void>
  process(chunk: I): Promise<O | null>
  stop(): Promise<void>
}
```

## 使用示例

### 1. 录音上传

```tsx
import { useAudioPipeline } from '@/lib/audio'

const RecordUpload = () => {
  const { start, stop, isRecording } = useAudioPipeline({
    input: 'mic',
    processors: ['upload'],
    output: 'file'
  })

  return (
    <div>
      <button onClick={start} disabled={isRecording}>
        开始录音
      </button>
      <button onClick={stop} disabled={!isRecording}>
        停止录音
      </button>
    </div>
  )
}
```

### 2. 实时语音识别

```tsx
const RealtimeASR = () => {
  const { start, stop, transcript } = useAudioPipeline({
    input: 'mic',
    processors: ['asr'],
    output: 'stream'
  })

  return (
    <div>
      <button onClick={start}>开始识别</button>
      <button onClick={stop}>停止识别</button>
      <p>{transcript}</p>
    </div>
  )
}
```

### 3. 文本转语音

```tsx
const TTSPlayer = ({ text }) => {
  const { speak, isSpeaking } = useAudioPipeline({
    input: 'text',
    processors: ['tts'],
    output: 'speaker'
  })

  return (
    <button onClick={() => speak(text)} disabled={isSpeaking}>
      播放语音
    </button>
  )
}
```

### 4. AI 语音助手

```tsx
const VoiceAssistant = () => {
  const { start, stop, response } = useAudioPipeline({
    input: 'mic',
    processors: ['asr', 'llm', 'tts'],
    output: 'speaker'
  })

  return (
    <div>
      <button onClick={start}>开始对话</button>
      <button onClick={stop}>结束对话</button>
      <p>回复: {response}</p>
    </div>
  )
}
```

## 基础录音功能

如果只需要简单的录音功能（不涉及识别/合成），使用 `MediaRecorder` API：

```tsx
import { useState, useRef } from 'react'

const BasicRecorder = () => {
  const [isRecording, setIsRecording] = useState(false)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<Blob[]>([])

  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    const mediaRecorder = new MediaRecorder(stream, {
      mimeType: 'audio/webm;codecs=opus'
    })

    mediaRecorder.ondataavailable = (e) => {
      if (e.data.size > 0) {
        chunksRef.current.push(e.data)
      }
    }

    mediaRecorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: 'audio/webm' })
      // 处理录音文件
      console.log('录音完成', blob)
      chunksRef.current = []
    }

    mediaRecorder.start()
    mediaRecorderRef.current = mediaRecorder
    setIsRecording(true)
  }

  const stopRecording = () => {
    mediaRecorderRef.current?.stop()
    setIsRecording(false)
  }

  return (
    <div>
      <button onClick={startRecording} disabled={isRecording}>
        开始录音
      </button>
      <button onClick={stopRecording} disabled={!isRecording}>
        停止录音
      </button>
    </div>
  )
}
```

## 音频可视化

```tsx
import { useEffect, useRef } from 'react'

const AudioVisualizer = ({ stream }: { stream: MediaStream }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const audioContext = new AudioContext()
    const analyser = audioContext.createAnalyser()
    const source = audioContext.createMediaStreamSource(stream)
    source.connect(analyser)

    analyser.fftSize = 256
    const bufferLength = analyser.frequencyBinCount
    const dataArray = new Uint8Array(bufferLength)

    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!

    const draw = () => {
      requestAnimationFrame(draw)
      analyser.getByteFrequencyData(dataArray)

      ctx.fillStyle = '#000'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      const barWidth = (canvas.width / bufferLength) * 2.5
      let x = 0

      for (let i = 0; i < bufferLength; i++) {
        const barHeight = dataArray[i]
        ctx.fillStyle = `rgb(${barHeight + 100}, 50, 50)`
        ctx.fillRect(x, canvas.height - barHeight, barWidth, barHeight)
        x += barWidth + 1
      }
    }

    draw()

    return () => {
      audioContext.close()
    }
  }, [stream])

  return <canvas ref={canvasRef} width={300} height={150} />
}
```

## 注意事项

1. **音频格式**：优先使用 `audio/webm;codecs=opus`，压缩比高，兼容性好
2. **权限处理**：需要请求麦克风权限，处理用户拒绝的情况
3. **浏览器兼容**：检查 `MediaRecorder` 和 `AudioContext` 的支持情况
4. **资源清理**：组件卸载时必须停止录音并关闭音频上下文
5. **音频流处理**：实时识别场景需要处理音频流的分片发送
