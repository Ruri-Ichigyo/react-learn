import { List, Spin, Alert } from 'antd'
import { useFetch } from '@hooks/use-fetch'
import type { User } from '@models/user'

/**
 * 用户列表组件 — 学习阶段第三阶段
 * 仅接收数据渲染 UI，业务逻辑在 hooks 层
 */
const UserList = () => {
  const { data: users, loading, error } = useFetch<User[]>(
    'https://jsonplaceholder.typicode.com/users'
  )

  if (loading) return <Spin tip="加载中..." />
  if (error) return <Alert type="error" message={`错误：${error}`} />

  return (
    <List
      dataSource={users ?? []}
      renderItem={(user) => (
        <List.Item key={user.id}>{user.name}</List.Item>
      )}
    />
  )
}

export default UserList
