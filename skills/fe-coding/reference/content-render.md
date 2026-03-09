# 富文本内容展示

## ContentRender 组件

用于安全地渲染富文本内容（如 TinyMCE 编辑器输出的 HTML）。

### 安装依赖

```bash
$PKG_MANAGER install dompurify
```

### 使用模板组件

项目已提供现成的 ContentRender 组件，位于 `skills/fe-coding/templates/web/components/ContentRender/index.tsx`。

使用时直接复制组件到项目 `src/components/ContentRender/index.tsx`：

```tsx
import ContentRender from '@/components/ContentRender'

const ArticleView = ({ htmlContent }) => {
  return (
    <div>
      <h1>文章标题</h1>
      <ContentRender content={htmlContent} className="prose max-w-none" />
    </div>
  )
}
```

### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `content` | `string` | 必填 | HTML 内容 |
| `className` | `string` | - | 额外的 CSS 类名 |

### 安全特性

- 使用 DOMPurify 自动净化 HTML，防止 XSS 攻击
- 适用于渲染用户输入的富文本内容
