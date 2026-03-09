# 编辑器集成 (RichText & Markdown)

## Markdown 编辑器
**推荐：Tiptap** (基于 ProseMirror)。

- **优势**：无头 (Headless) 模式，完全通过 CSS 控制 UI，非常适合 UnoCSS 项目。
- **常用扩展**：`StarterKit`, `Placeholder`, `Image`, `Link`, `Highlight`。
- **安装**：
  ```bash
  npm install @tiptap/react @tiptap/starter-kit @tiptap/extension-placeholder @tiptap/extension-image @tiptap/extension-link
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

## 富文本编辑器
**推荐：TinyMCE**。

- **优势**：功能完备，开箱即用，插件生态丰富。
- **适用场景**：需要复杂富文本编辑功能的场景。
- **安装**：
  ```bash
  $PKG_MANAGER install @tinymce/tinymce-react
  ```

### 基础用法
```tsx
import { Editor } from '@tinymce/tinymce-react'

const RichTextEditor = ({ value, onChange }) => {
  return (
    <Editor
      apiKey="your-api-key"
      value={value}
      onEditorChange={onChange}
      init={{
        height: 500,
        menubar: false,
        plugins: [
          'advlist', 'autolink', 'lists', 'link', 'image', 'charmap',
          'preview', 'anchor', 'searchreplace', 'visualblocks', 'code',
          'fullscreen', 'insertdatetime', 'media', 'table', 'help', 'wordcount'
        ],
        toolbar:
          'undo redo | blocks | bold italic forecolor | alignleft aligncenter ' +
          'alignright alignjustify | bullist numlist outdent indent | ' +
          'removeformat | link image | help',
        content_style: 'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }'
      }}
    />
  )
}
```

## 核心逻辑
1. **受控组件**：确保 `value` 变化能同步给表单，同时避免光标跳跃。
2. **图片上传**：实现 `onUpload` 钩子，将图片直传 S3 换取 URL 插回编辑器，不要保存 Base64。

### TinyMCE 图片上传配置
```tsx
<Editor
  init={{
    // ...其他配置
    images_upload_handler: async (blobInfo, progress) => {
      const url = await uploadToS3(blobInfo.blob(), (percent) => {
        progress(percent)
      })
      return url
    }
  }}
/>
```

### Tiptap 图片上传配置
```tsx
import Image from '@tiptap/extension-image'

const editor = useEditor({
  extensions: [
    StarterKit,
    Image.extend({
      addAttributes() {
        return {
          ...this.parent?.(),
          src: {
            default: null
          }
        }
      }
    }).configure({
      inline: true,
      allowBase64: false,
      HTMLAttributes: {
        class: 'rounded-lg max-w-full h-auto'
      }
    })
  ]
})
```
