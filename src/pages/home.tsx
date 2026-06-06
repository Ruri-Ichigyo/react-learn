import { Space, Typography, Divider } from 'antd'
import { Counter, UserList } from '@components'

const { Title, Paragraph } = Typography

/** 首页 — 汇总学习示例 */
const Home = () => (
  <Space direction="vertical" size="large" style={{ width: '100%', padding: 24 }}>
    <Title level={2}>React 学习框架</Title>
    <Paragraph>TS + React + Vite + Ant Design · 函数式编程增强版</Paragraph>

    <Divider>计数器（第三阶段）</Divider>
    <Counter />

    <Divider>用户列表（第三阶段）</Divider>
    <UserList />
  </Space>
)

export default Home
