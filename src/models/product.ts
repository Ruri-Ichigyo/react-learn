/** Product 类型定义 — 学习阶段 TS Day3 */

/** 可扩展对象用 interface（Google 规范：无 I 前缀，首字母大写） */
export interface Product {
  readonly title: string
  readonly price: number
  readonly stock: number
}

/** 只读类型用工具类实现，零成本抽象 */
export type ReadonlyProduct = Readonly<Product>
