# 页面创建与路由规范

## 路由机制
项目配置了 `vite-plugin-pages`，采用约定式路由：
- **普通页面**：在 `src/pages` 下创建 `.tsx` 文件。例如 `/app/user/list` 对应 `src/pages/app/user/list.tsx`。
- **动态路由**：使用方括号语法。例如 `/app/user/{id}` 对应 `src/pages/app/user/[id].tsx`。使用 `useParams` 获取参数。
- **布局功能**：支持 `layout` 嵌套（基于 `vite-plugin-vue-layouts` 的 React 实现或现有目录约定）。

## 目录例外
`src/pages` 目录下以下名称的目录不会被视作路由，用于存放页面私有资源：
- `components/`：页面级组件
- `assets/`：静态资源
- `blocks/`：业务功能块
- `hooks/`：页面私有 Hook
- `store/`：页面数据流

## 编写原则
1. 强制使用**函数式组件**。
2. 页面内容超出 300 行时，必须按功能拆分到 `components/` 或 `blocks/` 中。
3. 动态导入：通常由插件自动处理异步加载。
