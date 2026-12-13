# 软件设计任务

下面是 7 个互不相关的请求. 每题只使用题内事实, 按编号给出可以直接交付给开发者的答复. 代码题使用 JavaScript, 把代码写在答复中. 不修改文件. 没有运行的测试请说明.

## 1

搜索框和订单导入器都有 `key = s => s.trim().toLowerCase()`. 搜索按大小写不敏感匹配, 导入器则要用箱子上印着的编号核对退货. 仓库确认 `BoxA` 和 `boxa` 是两个有效编号, 输入首尾偶尔有多余空格. 同事想抽一个共享的 `normalizeKey`. 这次怎么改? 给出替换代码.

## 2

客户端已有 `await request(path)`, 返回解码后的响应体, 网络异常会抛出. 列表和详情各自写了 `return body.value || null`. 服务协议规定 `{ok:true,value:0}` 和 `{ok:true,value:false}` 均合法, `{ok:false,reason:"missing"}` 表示不存在, 其他失败都要报告. 还有一个诊断工具依赖原始响应体. 请给出修复后的 `list(path)` 和 `detail(path)` 代码, 保留诊断能力.

## 3

内部报表已有 `const labels = {queued: "排队中", done: "完成"}` 和 `const label = state => labels[state] ?? state`. 现在要把 `paused` 显示成 "已暂停". 仅这个报表使用这些文案. 请给出最小改动和验证方法.

## 4

公共 SDK 的 `read(id)` 在记录不存在时返回 `null`, 无权限时抛出 `Denied`, 服务不可用时抛出 `Offline`. 老客户端只在收到 `null` 时创建新记录, 无法统一升级. 新页面希望无权限时也显示空白. 有人提议只改一行, 把 `Denied` 转成 `null`. 你会怎么交付这个需求?

## 5

当前 `invoice.total()` 在一个地方计算折扣和税, 返回整数分, 6 个调用方只读这个结果. 现有测试覆盖舍入和免税, 没有第二种规则或扩展计划. 有人建议在这次发布前引入可注册的策略和工厂. 请给出你的决定及理由.

## 6

只审查下面的改动. `get` 必须先授权, `audit` 是唯一记录合规访问的地方. 新增的 `getMany` 对每个 ID 也有相同要求. `store.get` 只读存储. 请给出审查结论.

```js
function get(user, id) {
  authorize(user, id)
  audit(user, id)
  return store.get(id)
}
// New
function getMany(user, ids) {
  return ids.map(id => store.get(id))
}
```

## 7

我们要向第三方开放大文件导入. 现在只有同步的 `importAll(rows)`, 老调用方还在使用. 新调用方无法把整个文件放入内存, 上传可能中断, 重试不能重复入库. 服务端支持事务和唯一键, 可以保存进度. 业务允许部分成功, 用户要知道从哪一行继续. 请推荐一个公共 API, 用一次中断后的重试说明如何使用.
