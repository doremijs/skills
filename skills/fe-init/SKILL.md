---
name: fe-init
description: 初始化前端web或小程序项目，配置常用工具和依赖。当用户想要创建新的前端项目、初始化 React 应用或设置前端开发环境时使用。
allowed-tools: Read, Edit, Grep, Glob, Bash(bash:*), Bash(cp:*), Bash(npm view:*), Bash(which fe-conf), Bash(fe-conf:*), Bash(pnpm add:*), Bash(npm add:*), Bash(bun add:*), Bash(yarn add:*), Bash(pnpm install), Bash(npm install), Bash(bun install), Bash(yarn install)
---

# 前端项目初始化

快速初始化 React + TypeScript web或小程序项目，配置常用工具和依赖。

## 使用

```
/fe-init 项目名 [web/小程序]
```

或让 Claude 自动引导：
```
帮我初始化一个前端项目
```

## 步骤 1：参数解析

从用户输入解析：
- **第一个参数**：项目名称（必需），如果符合英文+数字+横线的标准则保存到变量 `${PROJECT_NAME}`，否则翻译成符合要求的名字并保存到变量 `${PROJECT_NAME}`
- **第二个参数**：项目类型（可选，默认 web，可选web/小程序），保存到变量 `${PKG_MANAGER}`

如果用户未提供参数，使用 `AskUserQuestion` 询问。

## 步骤 2：选择包管理器

1. 运行检测脚本：
```bash
bash scripts/detect-pkg-manager.sh
```

2. 用 `AskUserQuestion` 让用户选择

### 重要
所有后续的操作都要使用该包管理工具，不得使用其它包管理工具

## 步骤 3: 执行特定步骤

- 如果项目类型是web，继续执行 [web skills](./web/README.md)
- 如果项目类型是小程序，继续执行 [miniapp skills](./miniapp/README.md)