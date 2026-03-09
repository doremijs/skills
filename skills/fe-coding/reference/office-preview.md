# 在线 Office 预览与编辑

## OnlyOffice Document Server

**推荐使用 OnlyOffice** 作为统一的 Office 文档预览和编辑解决方案。

### 安装

```bash
$PKG_MANAGER install --save-dev @onlyoffice/document-editor-react
```

### 使用模板组件

项目已提供现成的 OnlyOffice 组件，位于 `skills/fe-coding/templates/web/components/OnlyOffice/index.tsx`。

使用时直接复制组件到项目 `src/components/OnlyOffice/index.tsx`：

### 组件使用

```tsx
import OnlyOfficeEditor from '@/components/OnlyOffice'

// 预览模式
<OnlyOfficeEditor
  documentKey="unique-doc-key"
  documentUrl="https://example.com/files/document.docx"
  fileType="docx"
  documentTitle="示例文档"
  readOnly
/>

// 编辑模式
<OnlyOfficeEditor
  documentKey="unique-doc-key"
  documentUrl="https://example.com/files/document.docx"
  fileType="docx"
  documentTitle="示例文档"
/>
```

### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `documentKey` | `string` | 必填 | 文档唯一标识，同一文档使用相同 key |
| `documentUrl` | `string` | 必填 | 文档地址 |
| `fileType` | `string` | 自动从 URL 提取 | 文件类型：`docx` / `xlsx` / `pptx` |
| `documentTitle` | `string` | 空字符串 | 文档标题 |
| `readOnly` | `boolean` | `false` | 是否只读模式 |
| `token` | `string` | `'MYSECRET'` | OnlyOffice JWT Token |

### 配置说明

| 配置项 | 预览模式 | 编辑模式 |
|--------|----------|----------|
| `mode` | `view` | `edit` |
| `permissions.edit` | `false` | `true` |
| `permissions.download` | `false` | `true` |
| `permissions.comment` | `false` | `true` |
