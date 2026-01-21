#!/usr/bin/env bash
#
# 检查 .gitignore 文件，建议添加常见需要忽略的文件/目录
#
# 使用方法：
#   bash scripts/check-gitignore.sh [目录]
#
# 参数：
#   目录 - 要检查的目录，默认为当前目录
#

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No

# 默认检查目录
CHECK_DIR="${1:-.}"

# 需要忽略的模式列表
IGNORE_PATTERNS=(
    "node_modules/"
    "dist/"
    "build/"
    ".next/"
    "out/"
    ".DS_Store"
    "*.local"
    ".env.local"
    ".env.*.local"
    "coverage/"
    ".coverage/"
    "*.log"
    "npm-debug.log*"
    "yarn-debug.log*"
    "yarn-error.log*"
    "pnpm-debug.log*"
    ".turbo/"
    "*.tsbuildinfo"
    ".nuxt/"
    ".cache/"
    ".vscode/.ropeproject"
    "*.swp"
    "*.swo"
    "*~"
)

# 检查 .gitignore 文件是否存在
check_gitignore_exists() {
    if [ ! -f "$CHECK_DIR/.gitignore" ]; then
        echo -e "${YELLOW}警告: $CHECK_DIR/.gitignore 文件不存在${NC}"
        return 1
    fi
    return 0
}

# 检查模式是否已在 .gitignore 中
is_pattern_in_gitignore() {
    local pattern=$1
    local gitignore_file="$CHECK_DIR/.gitignore"

    # 精确匹配或注释行
    if grep -q "^[[:space:]]*${pattern}" "$gitignore_file"; then
        return 0
    fi
    return 1
}

# 检查目录中是否存在需要忽略的文件/目录
pattern_exists_in_dir() {
    local pattern=$1

    # 移除末尾的斜杠
    local base_pattern="${pattern%/}"

    # 如果是目录模式（以 / 结尾），检查目录是否存在
    if [[ "$pattern" == */ ]]; then
        if [ -d "$CHECK_DIR/$base_pattern" ]; then
            return 0
        fi
    # 如果是通配符模式
    elif [[ "$pattern" == *"*"* ]]; then
        # 简化检查，只检查基础目录
        if ls "$CHECK_DIR/$base_pattern" 2>/dev/null | grep -q .; then
            return 0
        fi
    # 如果是普通文件
    else
        if [ -f "$CHECK_DIR/$pattern" ]; then
            return 0
        fi
    fi

    return 1
}

# 主函数
main() {
    echo -e "${BLUE}=== 检查 .gitignore 文件 ===${NC}"
    echo ""

    # 检查 .gitignore 是否存在
    if ! check_gitignore_exists; then
        echo -e "${YELLOW}建议创建 .gitignore 文件${NC}"
        return 1
    fi

    echo -e "${GREEN}✓ .gitignore 文件存在${NC}"
    echo ""

    # 检查每个模式
    suggestions=()
    for pattern in "${IGNORE_PATTERNS[@]}"; do
        # 检查是否已在 .gitignore 中
        if ! is_pattern_in_gitignore "$pattern"; then
            # 检查目录中是否存在该模式
            if pattern_exists_in_dir "$pattern"; then
                suggestions+=("$pattern")
            fi
        fi
    done

    # 输出建议
    if [ ${#suggestions[@]} -gt 0 ]; then
        echo -e "${YELLOW}以下模式建议添加到 .gitignore：${NC}"
        echo ""
        for pattern in "${suggestions[@]}"; do
            echo -e "  ${RED}-${NC} $pattern"
        done
        echo ""
        echo -e "${BLUE}添加命令:${NC}"
        echo ""
        echo -e "${GREEN}cat >> .gitignore << 'EOF'${NC}"
        for pattern in "${.suggestions[@]}"; do
            echo "$pattern"
        done
        echo -e "${GREEN}EOF${NC}"
    else
        echo -e "${GREEN}✓ .gitignore 配置良好，没有发现需要添加的模式${NC}"
    fi
}

# 执行主函数
main "$@"
