# 编辑器集成 (RichText & Markdown)

## 富文本编辑器 (TinyMCE)

### 使用模板组件

项目已提供现成的 TinyMCE 组件，位于 `skills/fe-coding/templates/web/components/TinyMCE/index.tsx`。

使用时直接复制组件到项目：

```bash
cp -r skills/fe-coding/templates/web/components/TinyMCE /path/to/project/src/components/
```

### 组件使用

```tsx
import TinyEditor from '@/components/TinyMCE'

const RichTextEditor = ({ value, onChange }) => {
  return (
    <TinyEditor
      height="500px"
      value={value}
      onChange={onChange}
    />
  )
}
```

### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `value` | `string` | - | 编辑器内容 |
| `onChange` | `(value: string) => void` | - | 内容变化回调 |
| `height` | `string` | - | 编辑器高度 |

### 特性

- 自动适配深色/浅色主题
- 中文界面
- 工具栏固定
- 支持图片、表格、全屏、预览等功能
- 内置常用字体和字号

### 内容展示

使用 ContentRender 组件安全地展示编辑器输出的 HTML：

```tsx
import ContentRender from '@/components/ContentRender'

const ArticleView = ({ content }) => {
  return <ContentRender content={content} className="prose" />
}
```

## Markdown 编辑器 (Tiptap)

如需 Markdown 编辑器，推荐使用 Tiptap：

### 安装依赖

```bash
$PKG_MANAGER install @tiptap/react @tiptap/starter-kit @tiptap/extension-placeholder @tiptap/extension-image @tiptap/extension-link
```

### 基础用法

```tsx
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'

const MarkdownEditor = ({ value, onChange }) => {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder: '请输入 Markdown 内容...'
      })
    ],
    content: value,
    onUpdate: ({ editor }) => {
      onChange(editor.getMarkdown())
    }
  })

  return <EditorContent editor={editor} className="prose max-w-none" />
}
```

## 图片上传配置

编辑器中的图片上传建议使用 S3 直传，参考 [文件操作](file-ops.md) 中的 `uploadToS3` 函数。
