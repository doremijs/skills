# 图片展示与优化

## 预览功能
**推荐：react-photo-view**。
支持全屏预览、缩放、旋转、翻页。

## 优化策略
1. **懒加载**：使用 `loading="lazy"` 或 `react-lazy-load-image-component`。
2. **格式适配**：优先请求 `webp` 格式图片。
3. **占位图**：图片加载前提供统一的 Placeholder 或 Base64 模糊图。

## 图片裁剪
- 库：`cropperjs`。
- 应用：头像换取、图片上传前的比例剪裁。
- 交互：提供拖拽缩放、旋转功能。
