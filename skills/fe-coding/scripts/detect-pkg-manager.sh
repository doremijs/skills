#!/usr/bin/env bash
#
# 检测系统已安装的包管理器
#
# 输出格式：每行一个已安装的包管理器名称
# 支持：pnpm, yarn, bun, npm
#
# 使用方法：
#   bash scripts/detect-pkg-manager.sh
#

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 已安装的包管理器列表
INSTALLED=()

# 检测包管理器是否已安装
# 参数: $1 - 包管理器命令名
check_pkg() {
    local pkg=$1
    if command -v "$pkg" >/dev/null 2>&1; then
        INSTALLED+=("$pkg")
        return 0
    fi
    return 1
}

# 检测所有支持的包管理器
main() {
    # 按优先级顺序检测
    check_pkg "pnpm"
    check_pkg "yarn"
    check_pkg "bun"
    check_pkg "npm"

    # 如果至少有一个已安装，输出列表
    if [ ${#INSTALLED[@]} -gt 0 ]; then
        echo "${INSTALLED[@]}"
    else
        echo -e "${RED}错误: 未找到已安装的包管理器${NC}" >&2
        echo -e "${YELLOW}请安装以下任一包管理器：${NC}" >&2
        echo "  - pnpm: https://pnpm.io/installation" >&2
        echo "  - yarn: https://yarnpkg.com/getting-started/install" >&2
        echo "  - bun: https://bun.sh/docs/installation" >&2
        echo "  - npm: (通常随 Node.js 一起安装)" >&2
        exit 1
    fi
}

# 执行主函数
main
