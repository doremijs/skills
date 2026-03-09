# 性能优化与列表渲染

## 虚拟列表 (Virtual List)

### 使用 Ant Design Virtual List

当数据量超过 100 条时，使用 Ant Design 内置的虚拟列表：

```tsx
import { List } from 'antd'

const VirtualList = () => {
  const data = Array.from({ length: 10000 }, (_, i) => ({
    id: i,
    name: `Item ${i}`
  }))

  return (
    <List
      virtual
      dataSource={data}
      renderItem={(item) => (
        <List.Item key={item.id}>
          {item.name}
        </List.Item>
      )}
    />
  )
}
```

### 使用 AHooks useVirtualList

```tsx
import { useVirtualList } from 'ahooks'

const CustomVirtualList = () => {
  const data = Array.from({ length: 10000 }, (_, i) => ({
    id: i,
    name: `Item ${i}`
  }))

  const [list, containerProps, wrapperProps] = useVirtualList(data, {
    itemHeight: 50,
    overscan: 5
  })

  return (
    <div {...containerProps} style={{ height: 300, overflow: 'auto' }}>
      <div {...wrapperProps}>
        {list.map((item) => (
          <div key={item.data.id} style={{ height: 50 }}>
            {item.data.name}
          </div>
        ))}
      </div>
    </div>
  )
}
```

## 无限滚动

### 使用 AHooks useInfiniteScroll

```tsx
import { useInfiniteScroll } from 'ahooks'
import { client } from '@/api'

const InfiniteList = () => {
  const { data, loading, loadingMore, reload, loadMore, noMore } = useInfiniteScroll(
    async (d) => {
      const page = d?.page ? d.page + 1 : 1
      const { error, data } = await client.get('/api/v1/items', {
        query: { page, pageSize: 20 }
      })

      if (error) {
        return { list: [], page: 1, hasMore: false }
      }

      const list = data?.list || []
      const mergedList = d?.list ? [...d.list, ...list] : list
      const hasMore = list.length >= 20

      return { list: mergedList, page, hasMore }
    },
    {
      isNoMore: (d) => !d?.hasMore
    }
  )

  return (
    <div>
      {data?.list.map((item) => (
        <div key={item.id}>{item.name}</div>
      ))}
      {!noMore && (
        <button onClick={loadMore} disabled={loadingMore}>
          {loadingMore ? '加载中...' : '加载更多'}
        </button>
      )}
    </div>
  )
}
```

## 渲染控制

### useMemo / useCallback

仅在性能瓶颈处使用：

```tsx
import { useMemo, useCallback } from 'react'

const Component = ({ items, onSelect }) => {
  // 复杂计算使用 useMemo
  const sortedItems = useMemo(() => {
    return items.sort((a, b) => a.createdAt - b.createdAt)
  }, [items])

  // 传递给 memo 子组件的函数使用 useCallback
  const handleClick = useCallback((id) => {
    onSelect(id)
  }, [onSelect])

  return <div>...</div>
}
```

### Skeleton 骨架屏

使用 UnoCSS 实现骨架屏：

```tsx
const Skeleton = ({ loading, children }) => {
  if (loading) {
    return (
      <div className="space-y-3">
        <div className="h-4 bg-gray-200 animate-pulse rounded" />
        <div className="h-4 bg-gray-200 animate-pulse rounded w-3/4" />
        <div className="h-4 bg-gray-200 animate-pulse rounded w-1/2" />
      </div>
    )
  }
  return <>{children}</>
}
```

## 代码分割

### React.lazy

```tsx
import { lazy, Suspense } from 'react'

// 大型组件懒加载
const ChartEditor = lazy(() => import('@/components/ChartEditor'))
const MonacoEditor = lazy(() => import('@monaco-editor/react'))

const App = () => (
  <Suspense fallback={<Skeleton loading />}>
    <ChartEditor />
  </Suspense>
)
```

## 防抖与节流

### 使用 AHooks

```tsx
import { useDebounce, useThrottle } from 'ahooks'

const SearchInput = ({ onSearch }) => {
  const [value, setValue] = useState('')

  // 防抖：延迟执行
  const debouncedValue = useDebounce(value, { wait: 500 })

  useEffect(() => {
    if (debouncedValue) {
      onSearch(debouncedValue)
    }
  }, [debouncedValue])

  // 节流：限制执行频率
  const handleScroll = useThrottle(() => {
    console.log('滚动事件')
  }, { wait: 200 })

  return <input value={value} onChange={(e) => setValue(e.target.value)} />
}
```

## Memo 组件

```tsx
import { memo } from 'react'

// 纯组件使用 memo 包裹
const Item = memo(({ data, onClick }) => {
  return <div onClick={() => onClick(data.id)}>{data.name}</div>
})
```
