import type { Todo } from '@models/todo'

/**
 * 纯函数层 — Todo 操作
 * 所有操作均返回新数组/对象，不修改原状态（不可变性）
 */

/** 添加 Todo */
export const addTodo = (todos: readonly Todo[], content: string): Todo[] => [
  ...todos,
  { id: Date.now(), content, completed: false },
]

/** 删除 Todo */
export const deleteTodo = (todos: readonly Todo[], id: number): Todo[] =>
  todos.filter((todo) => todo.id !== id)

/** 切换完成状态 */
export const toggleTodo = (todos: readonly Todo[], id: number): Todo[] =>
  todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  )
