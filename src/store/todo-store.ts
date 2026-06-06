import { create } from 'zustand'
import type { Todo } from '@models/todo'
import { addTodo, deleteTodo, toggleTodo } from '@pure/todo'

/**
 * Zustand Todo Store — 复用纯函数层逻辑
 * 状态更新均为不可变操作
 */
interface TodoStore {
  readonly todos: readonly Todo[]
  readonly add: (content: string) => void
  readonly remove: (id: number) => void
  readonly toggle: (id: number) => void
}

export const useTodoStore = create<TodoStore>((set) => ({
  todos: [],
  add: (content) =>
    set((state) => ({ todos: addTodo(state.todos, content) })),
  remove: (id) =>
    set((state) => ({ todos: deleteTodo(state.todos, id) })),
  toggle: (id) =>
    set((state) => ({ todos: toggleTodo(state.todos, id) })),
}))
