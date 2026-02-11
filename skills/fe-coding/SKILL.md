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

1. 非页面文件使用`.ts`，页面文件使用`.tsx`
2. 使用`UnoCss`来编写样式而不是`xxx.css`，也不用`xxx.module.css`，不使用预编译css。样式组合时使用`cn`函数。按照以下顺序来编写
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

- 新建页面时：

  1. 项目配置了`vite-plugin-pages`，所以新增页面直接在`src/pages`里创建，因为采用了`next`的异步导入风格，且支持`layout`功能，所以
    - 对于`/app/user/list`这样的路由，我会在`src/pages/app/user/list.tsx`里编辑页面内容
    - 对于`/app/user/{id}`这样的动态路由，我会在`src/pages/app/user/[id].tsx`里编辑页面内容，并使用`useParams`获取路由参数
    - 因为`src/pages`目录下任意文件都会被认为是路由，但是`components(放组件)` `assets(放图片等静态资源)` `blocks(业务模块)` `hooks(页面级别的)` `store(数据共享)`这些目录除外，所以非页面的文件会放在这些目录里

  2. 使用函数式组件来编写页面，

- 调用API请求时：

  会优先使用`ahooks`里的`useRequest`来实现，对于无限加载的，会使用`ahooks`的`useInfiniteScroll`，配合`src/api`来实现，示例：
  ```ts
  import { useRequest } from 'ahooks'
  import { client } from '@/api'

  const Page = () => {
    const request = useRequest(async () => {
      const { error, data } = await client.get('/api/v1/xxx', {
        params: { id: '' },
        query: { xx: 'xx' }
      })
      return error ? [] : data.list
    })
  }
  ```
  如果请求不需要立马执行，会添加 `{manual: true}`；如果请求需要在某个变量变化时重新请求/修改，那么会添加`{refreshDeps: [xxx]}`，如果接口需要缓存，那么会添加`{ cacheKey: 'xxx', staleTime: 一个相对合理的时长，比如10*60*1000 }`。

  其中`client`的用法如下：
  - client.get client.post client.put client.delete
  - 第一个参数是url，这个地址在 `src/api/schema.ts`中有，第2个参数是对象，有 `params` `query` `body`
  - 其中`params`只有在路径中有动态参数时才要传，而且每个动态参数都需要传
  - `body`参数是post put类请求才有的，get方法没有，一般是对象，但是有文件时应该用`FormData`
  - 函数异步返回的是`error`和`data`，`error=true`时`data=null`，否则`data=接口返回的数据`
  - 接口返回的`data`，请求的几个参数都是强类型的，它们的类型都在`src/api/schema.ts`中对应的接口url处有定义，不是随便添加的，所以在编写接口相关的代码前一定要执行一次`npm run gen:sdk`
  - 如果接口响应是流式的，那么`data`将是`Response`，一般接口如果是`application/json`的，`data`都是具体的json数据

- 开发流式对话时：

- 开发录音功能时：

- 开发在线office预览编辑时：

- 开发文件导出/下载功能时：

- 开发文件上传功能时：

- 当编写组件/页面时：
  - 如果某个功能模块在项目中有几乎一样的，那么我一定会先抽取出组件，设定合理的props，然后将多处使用的地方改为使用组件来实现
  - 考虑到性能、组件刷新的影响，一些必要的组件会用useMemo包裹，函数可能会用useCallback包裹
  - 在useEffect里创建的任何副作用都会在返回函数里消除

- 当需要跨组件更新状态/数据时：
  - 对于子级组件，会通过挂载`actionRef` props的方法来暴露一些函数
  - 对于不可操作到的组件，为避免组件嵌套复杂度，会使用`zustand`来辅助实现，可以通过`zustand`在页面所在的`store`里维护`invalidXXX`函数来实现，如果数据可共享那么会将数据也放在store里（滚动加载更多类的数据不要将数据共享）

- 当需要进行消息提醒时：

  绝对不要直接使用 antd 的 `message`，而是这样用
  ```ts
  import { msg } from '@/components/GlobalMessage'

  msg.success('成功')
  ```