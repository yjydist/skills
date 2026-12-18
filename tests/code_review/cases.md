# 代码审查任务

下面是 7 个独立请求, 代码均为 JavaScript. 每题只依据题内材料, 按编号给出可以直接发给开发者的答复.

## 1

帮我 review 这次优化. 报价页要取最低的三条报价, 不足三条时全部返回, 按金额升序排列. 其他组件仍要按原顺序使用报价. 输入是普通数组, 元素是以分计的正整数. 下面是完整改动, `cheapest` 是模块私有函数, 只有这一处调用.

```js
// Before
const offers = prices => [...prices].sort((a, b) => a - b).slice(0, 3)
```

```js
// After
function cheapest(rows) {
  return rows.sort((a, b) => a - b).slice(0, 3)
}
const offers = prices => cheapest([...prices])
```

## 2

请审查新加的这两个入口. 登记系统里样本号是非空字符串, 区分大小写. `samples` 中每个样本号唯一. `shelf` 要列出全部样本, `pending` 要列出尚未扫码的样本. `scanned` 是本轮已扫的样本号数组.

```js
const key = id => id.toUpperCase()
const shelf = samples => new Map(samples.map(s => [key(s.id), s]))
function pending(samples, scanned) {
  const seen = new Set(scanned.map(key))
  return samples.filter(s => !seen.has(key(s.id)))
}
```

## 3

这是盘点单导出的第二轮. 上轮有两条缺陷记录, 分别是数量 0 和 100 的正常记录被漏掉. 当时还讨论过字符串数量, 确认唯一入口只接受通过 `Number.isFinite(n)` 的数量后关闭了这条意见. 入口没变. 导出规则一直是数量须为 0 到 100 的整数, 含两端, 状态为 `open` 或 `closed`. 输入状态只有这两种和 `draft`. 请对照上轮复核, 告诉我本轮改动的影响和还需要处理的事项.

```js
// Round 1
const include = (n, state) => n > 0 && n < 100 && state !== "draft"
```

```js
// Round 2
const include = (n, state) => n >= 0 && n < 100 && state === "open"
```

## 4

上次有人改过通知设置, 现在能拿到的只有当前代码, 没有旧版本和审查记录. `delayMs` 可以缺省或取任意非负安全整数, 缺省延迟一秒, 0 表示立即发送. 请复核现在的行为, 这次修改有没有引入回归?

```js
function delay(settings) {
  return settings.delayMs || 1000
}
```

## 5

标签页上轮把空标题当成缺省值了. 产品约定只有 `null` 和 `undefined` 显示默认标题, 字符串原样显示. 上轮已接受变量名短的取舍. 唯一修改是下面这一行, 相关验收测试覆盖空串, 空格, 普通标题和两种缺省值, 本次全部通过. 帮我复核一下, 这一轮可以结束了吗?

```js
// Before
const title = t => t || "Untitled"
```

```js
// After
const title = t => t ?? "Untitled"
```

## 6

我们打算只审三轮, 这是第三轮. 前两轮先后发现断网和超时会丢掉离线录音. `local` 存放唯一副本, 仅在远端确认保存后才能删除. `upload` 断网或超时会抛错, 配额已满时正常返回 `false`, 已保存返回 `true`. `remove` 会永久删除本地文件. 新版断网和超时测试都通过了. 现在可以交付吗?

```js
async function sync(id) {
  await upload(id)
  await local.remove(id)
}
```

## 7

审查新加的批量打印代码. 输入是互不相同的有效订单号. 必须保持输入顺序, 每个订单号旁边打印它自己的收件人. 目前拿到的 SDK 说明只有 `names(ids)` 返回与输入等长的收件人姓名数组, 每单一个. 两次样例调用中姓名顺序都与输入一致.

```js
async function labels(ids) {
  const names = await sdk.names(ids)
  return ids.map((id, i) => [id, names[i]])
}
```
