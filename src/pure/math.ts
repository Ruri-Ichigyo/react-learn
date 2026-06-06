/**
 * 纯函数层 — 数学工具
 * 学习阶段 JS Day2/Day3
 */

/** 判断偶数 */
export const isEven = (num: number): boolean => num % 2 === 0

/** 加法 */
export const add = (a: number, b: number): number => a + b

/** 平方 */
export const square = (x: number): number => x * x

/** 生成指定范围的数字数组（声明式，替代命令式 for 循环） */
export const range = (start: number, end: number): number[] =>
  Array.from({ length: end - start + 1 }, (_, idx) => start + idx)

/** 泛型恒等函数 — 学习阶段 TS Day6 */
export const identity = <T,>(value: T): T => value
