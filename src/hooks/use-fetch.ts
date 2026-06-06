import { useState, useEffect, useCallback } from 'react'

/**
 * 通用请求 Hook — 封装副作用
 * 副作用仅在此层处理，纯函数层无外部依赖
 */
interface FetchState<T> {
  readonly data: T | null
  readonly loading: boolean
  readonly error: string | null
}

export const useFetch = <T,>(url: string): FetchState<T> => {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(url)
      if (!res.ok) throw new Error(`请求失败: ${res.status}`)
      const json = (await res.json()) as T
      setData(json)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setLoading(false)
    }
  }, [url])

  // 数据请求在 effect 中触发是标准模式，后续阶段会迁移到 React Query
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void fetchData()
  }, [fetchData])

  return { data, loading, error }
}
