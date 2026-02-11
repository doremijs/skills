# Web 应用初始化

## 前置条件

已获取项目名称 `${PROJECT_NAME}` 和包管理器 `${PKG_MANAGER}`

## 步骤

### 1. 问询安装位置

用 `AskUserQuestion` 询问用户是在当前目录新建还是新建一个目录。

### 2. 初始化项目

```bash
cd /tmp && rm -rf ${PROJECT_NAME}-temp && pnpm create vite@latest -t react-swc-ts --no-rolldown --no-interactive ${PROJECT_NAME}-temp
```

然后将`${PROJECT_NAME}-temp`目录里的文件根据用户之前选择的项目位置复制过去，并删除 `/tmp/${PROJECT_NAME}-temp` 目录

#### 重要
严格禁止不通过命令行来创建文件！！

### 2. 清理 ESLint

```bash
cd ${PROJECT_NAME}
rm -f eslint.config.js
# 或者其他eslint的配置文件
```
然后用 Edit 工具删除 package.json 中的 eslint 相关依赖和 scripts

### 3. 更新 Vite 版本

```bash
npm view vite dist-tags
```
如果 latest < 8.0.0，使用 beta 版本，否则使用 latest 版本。

然后修改 `package.json` 中`vite`版本号。同时添加 `engines.node`: `">=20.19.0"`

### 4. 安装 fe-conf

```bash
# 先检查本地是否有 fe-conf 命令
which fe-conf && fe-conf -v
# 如果有且版本在0.4.0版本以上则直接执行
# -m 参数可以跳过交互式，直接创建文件
fe-conf -m biome,browserslist,editorconfig,git,igit,o2t
# 否则则执行
${PKG_MANAGER}x @doremijs/fe-conf -m biome,browserslist,editorconfig,git,igit,o2t
```

### 5. 安装核心依赖

```bash
${PKG_MANAGER} add ahooks clsx dayjs react-router react-router-dom tailwind-merge zustand
${PKG_MANAGER} add -D unocss @unocss/reset vite-plugin-pages vite-plugin-svgr
```

### 6. 询问可选依赖

用 `AskUserQuestion` 询问是否需要下面依赖（multiSelect: true）：
- antd (Ant Design)
- echarts + echarts-for-react (图表)
- @ant-design/icons（建议配合antd使用）
- lucide-react (图标)

用 `AskUserQuestion` 询问是否需要下面依赖（multiSelect: true）：
- @ant-design/x (LLM常用组件)
- @ant-design/x-markdown (流式Markdown渲染)
- copy-to-clipboard（复制到剪切板）

再用 `AskUserQuestion` 询问（multiSelect: true）：
- jszip (文件压缩)
- file-saver (保存文件)
- es-toolkit (lodash 替代)

问询结束后使用 `${PKG_MANAGER}` 安装用户所选的依赖到`dependencies`，如果选择了 `file-saver`，还需要在`devDependencies`里添加`@types/file-saver`

### 7. 配置文件

- `tsconfig.app.json` 中 `compilerOptions`添加
  ```
  "types": ["vite/client", "vite-plugin-pages/client-react", "vite-plugin-svgr/client"],
  "paths": {
    "@/*": ["./src/*"]
  }
  ```

### 8. 代码文件

将`templates/web`目录中的文件全部复制到项目，有则覆盖，同时删除`src/App.tsx`。

然后判断
- 如果安装了 antd或antx，则将项目中`App.full.tsx`重命名为`App.tsx`，同时删除`src/App.base.tsx`
- 否则，则将项目中`App.base.tsx`重命名为`App.tsx`，同时删除`src/App.full.tsx`
- 如果安装了 antx，那么`App.tsx`里的`<ConfigProvider>`需要换成`<XProvider>`
  ```
  import { XProvider } from '@ant-design/x'
  /// ...

  // <ConfigProvider> 换成下面的
  <XProvider
    locale={zhCN}
    theme={{
      token: {
        colorPrimary: AppTheme.primaryColor
      }
    }}
  >
    {ready ? <_App /> : <Spin size="large" fullscreen />}
  </XProvider>
  ```


### 9. 依赖安装

```bash
${PKG_MANAGER} install
```

### 10. 其余配置

使用 `AskUserQuestion` 继续询问用户

1. 是否更新网站标题，如果更新请提供网站名称，然后更新 `index.html`里的 `<title>`标签内容
2. 运行 `bash scripts/check-gitignore.sh`
3. 修改`package.json`中`build`脚本，去掉`tsc`验证的步骤，同时在`build`脚本前添加 `node scripts/build-info.mjs`

### 文件清理
- 移除 `src/App.css` `src/index.css` `src/assets/react.svg` 文件

## 验证

通过`${PKG_MANAGER} dev`命令启动查看是否有报错来验证服务是否正常，没有问题的话关闭dev服务，有问题则修复，直到解决完成