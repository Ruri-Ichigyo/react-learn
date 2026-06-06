import { describe, it, expect } from 'vitest'
import { isEven, add, square, range, identity } from '../math'

describe('isEven', () => {
  it('偶数返回 true', () => expect(isEven(2)).toBe(true))
  it('奇数返回 false', () => expect(isEven(3)).toBe(false))
})

describe('add', () => {
  it('正常加法', () => expect(add(1, 2)).toBe(3))
  it('负数', () => expect(add(-1, 1)).toBe(0))
})

describe('square', () => {
  it('正数平方', () => expect(square(10)).toBe(100))
  it('零', () => expect(square(0)).toBe(0))
})

describe('range', () => {
  it('生成 1-5', () => expect(range(1, 5)).toEqual([1, 2, 3, 4, 5]))
  it('单元素', () => expect(range(3, 3)).toEqual([3]))
})

describe('identity', () => {
  it('字符串', () => expect(identity('test')).toBe('test'))
  it('数字', () => expect(identity(123)).toBe(123))
})
