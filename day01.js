// 练习1：基础变量定义
// 按要求定义3个变量，用console.log打印：

// 姓名name：字符串类型
// 年龄age：数字类型
// 是否是管理员isAdmin：布尔类型

const name = 'dave'
const age = 18
const isAdmin = true

//console.log({ name, age, isAdmin })
//age = 22 //error
const user = { name: 'payne', age: 18, isAdmin: false }
user.age = 22
console.log({ user })

console.log('name类型：', typeof name) // string
console.log('age类型：', typeof age) // number
console.log('isAdmin类型：', typeof isAdmin) // boolean
