import { create } from 'zustand'
import type { User } from '@models/user'

/**
 * Zustand 状态管理 — 学习阶段第四阶段
 * 纯函数更新，不可变操作
 */
interface UserStore {
  readonly users: readonly User[]
  readonly addUser: (user: User) => void
  readonly deleteUser: (id: number) => void
}

export const useUserStore = create<UserStore>((set) => ({
  users: [],
  addUser: (user) =>
    set((state) => ({ users: [...state.users, user] })),
  deleteUser: (id) =>
    set((state) => ({ users: state.users.filter((u) => u.id !== id) })),
}))
