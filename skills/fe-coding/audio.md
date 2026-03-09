一、核心设计思想

把所有场景抽象成 三种能力

Input  ->  Processor  ->  Output
Input

数据来源

mic（麦克风）

file（音频文件）

text（文本）

Processor

处理器

upload

asr

tts

llm

translate

Output

输出方式

file

stream

speaker

websocket

callback

二、统一 Pipeline 模型

设计一个 音频任务 pipeline

type AudioTask = {
  input: AudioInput
  processors: Processor[]
  output: AudioOutput
}

例子：

1 录音上传
mic -> upload -> server
{
  input: MicInput(),
  processors: [UploadProcessor()],
  output: HttpOutput()
}
2 实时语音转写
mic -> asr -> text stream
{
  input: MicInput(),
  processors: [ASRProcessor()],
  output: TextStreamOutput()
}
3 文本转语音
text -> tts -> speaker
{
  input: TextInput(),
  processors: [TTSProcessor()],
  output: SpeakerOutput()
}
4 语音助手
mic -> asr -> llm -> tts -> speaker
{
  input: MicInput(),
  processors: [
    ASRProcessor(),
    LLMProcessor(),
    TTSProcessor()
  ],
  output: SpeakerOutput()
}
三、前端核心模块设计

建议拆成 5个核心模块

audio-core
audio-recorder
audio-stream
audio-processors
audio-output

结构

audio/

 recorder/
   mic.ts
   file.ts

 stream/
   pcm_stream.ts
   opus_stream.ts

 processors/
   asr.ts
   tts.ts
   upload.ts
   llm.ts

 providers/
   openai.ts
   deepgram.ts
   whisper.ts
   azure.ts

 output/
   speaker.ts
   file.ts
   websocket.ts
四、统一 Processor 接口

核心接口

interface Processor<I, O> {
  start(): Promise<void>
  process(chunk: I): Promise<O | null>
  stop(): Promise<void>
}
ASR Processor
class ASRProcessor implements Processor<AudioChunk, string> {
  async process(chunk: AudioChunk) {
    return this.provider.transcribe(chunk)
  }
}
TTS Processor
class TTSProcessor implements Processor<string, AudioChunk> {
  async process(text: string) {
    return this.provider.synthesize(text)
  }
}
五、Provider Adapter

你会遇到不同后端：

provider	协议
OpenAI Realtime	websocket
Deepgram	websocket
Azure Speech	websocket
Whisper API	http
Google Speech	grpc

统一成 adapter

interface ASRProvider {
  connect(): Promise<void>
  sendAudio(chunk: AudioChunk): Promise<void>
  onText(cb: (text: string) => void)
}

示例：

providers/

openai_asr.ts
deepgram_asr.ts
azure_asr.ts
local_whisper.ts
六、统一 AudioStream

所有音频统一格式：

Float32 PCM
16k sample rate
mono

定义：

type AudioChunk = {
  data: Float32Array
  sampleRate: number
  timestamp: number
}
七、Pipeline Runner

核心执行器

class AudioPipeline {
  constructor(private task: AudioTask) {}

  async start() {
    const input = this.task.input
    const processors = this.task.processors

    input.onData(async chunk => {
      let data = chunk

      for (const p of processors) {
        data = await p.process(data)
      }

      this.task.output.write(data)
    })
  }
}
八、前端使用示例
实时语音识别
const pipeline = new AudioPipeline({
  input: new MicInput(),
  processors: [
    new ASRProcessor({
      provider: new DeepgramProvider()
    })
  ],
  output: new TextOutput(text => {
    console.log(text)
  })
})

pipeline.start()
AI语音助手
const pipeline = new AudioPipeline({
  input: new MicInput(),
  processors: [
    new ASRProcessor(),
    new LLMProcessor(),
    new TTSProcessor()
  ],
  output: new SpeakerOutput()
})
九、解决的核心问题

这个架构可以解决：

问题	解决
不同ASR服务	provider adapter
不同协议	stream统一
实时/非实时	processor控制
文件/麦克风	input统一
websocket/http	output统一
十、进阶能力（建议预留）

如果你要做 企业级语音系统，建议预留：

1 VAD（语音检测）
mic -> vad -> asr

减少token费用

2 buffer

处理延迟

3 retry

网络断线

4 multiplex

同时多个 processor

mic -> [upload, asr]
十一、最强形态（推荐）

最终会变成一个 Audio SDK

类似：

ai-audio-sdk

提供：

createRecorder()
createASR()
createTTS()
createVoiceAgent()

使用：

const agent = createVoiceAgent({
  asr: "deepgram",
  llm: "gpt4o",
  tts: "elevenlabs"
})

agent.start()