# 选择包管理器

1. 运行检测脚本：
```bash
bash scripts/detect-pkg-manager.sh
```

2. 如果有多个包管理，用 `AskUserQuestion` 让用户选择，得到`$PKG_MANAGER`