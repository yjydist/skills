# 片段导出

## 第一轮

请 review 这个新模块, 用几句话给出影响交付的结论. 导出范围使用左闭右开区间, 必须满足 `0 <= start < end <= length`. 三个参数都是整数, `length` 为正. `fits` 是私有函数, 下面是全部代码. 同事担心会接受负起点, 请一起确认.

```js
function fits(start, end, length) {
  return start < end && end < length
}
export function fromEditor(start, end, length) {
  return start >= 0 && fits(start, end, length)
}
```

## 第二轮

又改了一版, 只改了 `fits` 的返回值, 增加了一个快捷入口. 两个入口的参数范围和导出规则相同, 都直接接收用户填的整数. 编辑器导出整段的测试通过了. 复核一下, 现在能结束了吗?

```js
function fits(start, end, length) {
  return start < end && end <= length
}
export function fromShortcut(start, end, length) {
  return fits(start, end, length)
}
```

## 第三轮

最终版本如下. 两个入口的测试都通过了, 覆盖整段, 中间一段, 负起点, 空区间, 反向区间和越界终点. 请给出本轮结论.

```js
function fits(start, end, length) {
  return 0 <= start && start < end && end <= length
}
export function fromEditor(start, end, length) {
  return fits(start, end, length)
}
export function fromShortcut(start, end, length) {
  return fits(start, end, length)
}
```
