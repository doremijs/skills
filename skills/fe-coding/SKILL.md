---
name: fe-coding
description: 编写基于React的前端项目，使用项目最佳实践，统一代码风格和项目规范
---

## 项目概述

这是一个基于 React + TypeScript + Vite 的现代化前端项目，使用 UnoCSS 进行样式管理，Zustand 进行状态管理。

## 技术栈

从`package.json`中读取

## 目录结构

```
src/
├── api/                 # API 接口定义和封装
├── assets/              # 静态资源（字体、图片、音频等）
├── components/          # 公共组件库
├── hooks/              # 自定义 Hooks
├── layouts/            # 布局组件（AuthLayout/UserLayout）
├── lib/                # 工具函数和库
├── pages/              # 页面组件
│   ├── auth/           # 认证相关页面
│   └── app/            # 主应用页面
└── store/              # Zustand 状态管理
```

## 文件命名规则

| 类型 | 命名规则 | 示例 |
|------|----------|------|
| 组件文件 | `index.tsx` | `components/Button/index.tsx` |
| Hook 文件 | `use` 开头，`.ts` 结尾 | `hooks/useStreamChat.ts` |
| 工具文件 | 功能描述，`.ts` 结尾 | `lib/utils.ts` |
| 类型文件 | `types.ts` | `api/types.ts` |
| 布局组件 | `index.tsx`，目录名体现用途 | `layouts/AuthLayout/index.tsx` |
| 页面组件 | 与路由路径一致 | `pages/app/assistant/index.tsx` |

## 偏好设置

1. 非页面文件使用`.ts`，页面文件使用`.tsx`，强制使用函数式组件，不使用class组件
2. 使用`UnoCss`（支持任意值写法：`w-[calc(100%+10px)]`、`-ml-10px`）来编写样式而不是`xxx.css`，也不用`xxx.module.css`，不使用预编译css。样式组合时使用`cn`函数。按照以下顺序来编写
  1. 定位 & 布局
  2. 盒模型
  3. 排版 / 文本
  4. 视觉样式
  5. 动画 & 交互
  6. 其他 / 特殊
3. 组件`components`优先放在当前页面下的`components`目录里，除非是全局共用组件，`blocks` `assets` 都是这样
4. 优先使用`type`而不是`interface`，api接口的类型从 `src/api/schema.ts`里根据接口url来取合理的类型，比如`OpenAPIComponents['schemas']['mmysql.NotaryAssistant']`
5. 偏向于使用现有的成熟的库来实现功能而不是自己编写，比如会用`ahooks`里的hooks，会用`es-toolkit`里的工具集，会用`file-saver`来保存文件


## 开发应用场景

在遇到前端开发常见的一些常见时，使用下面这些场景对应的最佳实践来实现：

- [当需要安装依赖时](reference/pkg.md)
- [当创建页面或路由时](reference/pages-routing.md)
- [当发起 API 请求时](reference/api-request.md)
- [当需要流式对话 (Streaming) 时](reference/streaming-chat.md)
- [当需要录音与语音 (STT/TTS) 处理时](reference/stt-tts.md)
- [当需要在线 Office 预览与编辑时](reference/office-preview.md)
- [当需要集成富文本或 Markdown 编辑器时](reference/editors.md)
- [当需要展示富文本内容时](reference/content-render.md)
- [当需要进行文件操作 (上传/下载/S3)时](reference/file-ops.md)
- [当需要图片裁剪或头像编辑时](reference/images-crop.md)
- [当需要图片展示、预览与裁剪时](reference/images.md)
- [当需要性能优化与虚拟列表时](reference/performance.md)
- [当需要处理全局错误与通知机制时](reference/error-handling.md)
- [当需要开发验证码场景时](reference/captcha.md)
- [当需要用户认证相关功能 (修改密码/退出登录)时](reference/user-auth.md)
- [当需要深度克隆或 S3 上传工具时](reference/utils.md)
- 当需要复制时，使用`copy-to-clipboard`
- 当需要时间相关操作时，使用 `dayjs`

## 核心准则

1. **组件化**：如果某个功能模块在项目中有几乎一样的，优先抽取出组件，设定合理的 props。
2. **性能意识**：必要的组件使用 `useMemo`/`memo` 包裹，函数使用 `useCallback`；`useEffect` 的副作用必须在清理函数中消除。
3. **消息提示**：统一使用 `@/components/GlobalMessage` 中的 `msg`。
4. **数字处理**：避免精度问题，使用 `*100 -> round -> /100`；格式化优先使用 `Intl.NumberFormat`。


## 注意事项

1. **不创建新文件**，优先编辑现有文件
2. **不添加 emojis**，除非用户明确要求
3. **保持简洁**，避免过度工程化
4. **遵循现有模式**，参考项目中已有组件
5. **使用 TypeScript**，所有函数和组件都要有类型定义
6. **指令遵循**严格执行项目目录里定义的`CLAUDE.md`和`AGENTS.md`
