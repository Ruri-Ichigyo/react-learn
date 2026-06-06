import { useState } from 'react'
import { Button, Space, Typography } from 'antd'

const { Text } = Typography

/**
 * 计数器组件 — 学习阶段第三阶段
 * 纯函数组件：相同 props 返回相同 UI
 * state 更新采用函数式更新，避免闭包问题
 */
const Counter = () => {
  const [count, setCount] = useState(0)

  // 函数式更新：避免闭包陷阱
  const increment = () => setCount((prev) => prev + 1)
  const decrement = () => setCount((prev) => prev - 1)

  return (
    <Space>
      <Button onClick={decrement}>-1</Button>
      <Text strong>{count}</Text>
      <Button type="primary" onClick={increment}>
        +1
      </Button>
    </Space>
  )
}

export default Counter
