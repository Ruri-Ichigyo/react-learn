import { describe, it, expect } from 'vitest'
import { addTodo, deleteTodo, toggleTodo } from '../todo'
import type { Todo } from '@models/todo'

const mockTodos: readonly Todo[] = [
  { id: 1, content: '学习 React', completed: false },
  { id: 2, content: '学习 TypeScript', completed: true },
]

describe('addTodo', () => {
  it('应添加新 Todo 且不修改原数组', () => {
    const result = addTodo(mockTodos, '学习 Zustand')

    expect(result).toHaveLength(3)
    expect(result[2]?.content).toBe('学习 Zustand')
    expect(result[2]?.completed).toBe(false)
    // 验证不可变性
    expect(mockTodos).toHaveLength(2)
  })
})

describe('deleteTodo', () => {
  it('应删除指定 id 的 Todo 且不修改原数组', () => {
    const result = deleteTodo(mockTodos, 1)

    expect(result).toHaveLength(1)
    expect(result[0]?.id).toBe(2)
    expect(mockTodos).toHaveLength(2)
  })

  it('删除不存在的 id 应返回原长度数组', () => {
    const result = deleteTodo(mockTodos, 999)
    expect(result).toHaveLength(2)
  })
})

describe('toggleTodo', () => {
  it('应切换指定 Todo 的完成状态', () => {
    const result = toggleTodo(mockTodos, 1)

    expect(result[0]?.completed).toBe(true)
    // 原数组不可变
    expect(mockTodos[0]?.completed).toBe(false)
  })
})
