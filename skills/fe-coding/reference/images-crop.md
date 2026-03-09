# 图片裁剪与头像编辑

## 图片裁剪器 (ImageCropper)

### 安装依赖

```bash
$PKG_MANAGER install cropperjs react-cropper
```

### 使用模板组件

项目已提供现成的 ImageCropper 组件，位于 `skills/fe-coding/templates/web/components/ImageCropper/index.tsx`。

使用时直接复制组件到项目 `src/components/ImageCropper/index.tsx`：

```tsx
import ImageCropper from '@/components/ImageCropper'

const CropImage = () => {
  const [croppedImage, setCroppedImage] = useState<string>()

  return (
    <ImageCropper
      image="/path/to/image.jpg"
      aspectRatio={16 / 9}
      quality={0.8}
      outputType="image/jpeg"
      autoCropArea={0.8}
      onChange={setCroppedImage}
    />
  )
}
```

### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `image` | `string \| File` | - | 图片地址或 File 对象 |
| `aspectRatio` | `number` | - | 裁剪比例，如 `16/9`、`1/1` |
| `quality` | `number` | - | 输出质量 0-1 |
| `outputType` | `string` | - | 输出类型，如 `image/jpeg` |
| `autoCropArea` | `number` | - | 初始裁剪区比例 0-1 |
| `actionRef` | `MutableRefObject` | - | 暴露 `getCanvas()` 方法 |
| `onChange` | `(url: string) => void` | - | 裁剪完成回调 |

## 头像编辑器 (AvatarEditor)

### 使用模板组件

基于 ImageCropper 封装的头像编辑组件，位于 `skills/fe-coding/templates/web/components/AvatarEditor/index.tsx`。

```tsx
import AvatarEditor from '@/components/AvatarEditor'

const EditAvatar = () => {
  const [avatar, setAvatar] = useState<string>()

  return (
    <AvatarEditor
      value={avatar}
      onChange={setAvatar}
    />
  )
}
```

### 特性

- 固定 `1:1` 裁剪比例
- 左侧裁剪预览，右侧圆形预览
- 内置上传按钮
- 输出质量 `0.8`
