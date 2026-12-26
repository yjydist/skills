# flat 使用文档

调用 `$flat` 时, 说清谁要用它做什么就够了. 例如 `$flat 给学校旧书市集做个手机页面, 能按书名查到取书桌号.` 技能会根据内容决定配色、构图、字体、插画和交互层次. 已有品牌、尺寸或必须保留的功能可以一并说明.

将 [skills/flat/](../skills/flat/) 整个目录提供给客户端, 保留相对路径. [技能入口](../skills/flat/SKILL.md) 和[客户端配置](../skills/flat/agents/openai.yaml) 使用同一个名字 `flat`. 支持自动选择的客户端可以匹配 Flat 2.0、Modern Flat 等明确的风格请求. 只说“简洁”或“圆角”时, 不默认选用这套风格.

## 先看一个区别

左右两张旅行卡片的排版、按钮和配色基本相同. 右侧的卡片与蓝色按钮下方多了浅投影. 即使遮住投影, 按钮仍然能靠形状、颜色和文字被认出来.

![同一张旅行卡片在传统扁平和 Flat 2.0 中的区别](../skills/flat/references/lake.png)

Flat 2.0 保留大片平整的颜色和清楚的轮廓, 只在需要分清前后关系、操作或状态时增加层次. 例如 [NN/g 收录的 Evernote 界面](https://www.nngroup.com/articles/flat-design/#toc-fattening-flat-design-4) 在笔记列表上方放了一个加号. 点开后背景淡下去, 操作从加号所在的位置展开.

## 三个可以动手试的例子

在支持 JavaScript 和原生对话框的现代浏览器中直接打开 HTML 文件. 示例使用虚构数据, 无需联网或构建, 刷新后恢复初始状态.

### 1. 哪些地方值得加投影

打开[《林间来信》](../skills/flat/assets/layers.html), 点“字号”, 保持面板展开, 来回切换“无投影”“选择性投影”和“处处投影”. 看看哪一种最容易分清正文、按钮和临时面板. 按 Esc 关闭面板, 点“再读一封”查看换文案后的排版.

![暖白纸面上的鸟类书封、试读段落和字号控制](../skills/flat/references/letters.png)

### 2. 风景怎样给操作留位置

打开[岛间渡轮](../skills/flat/assets/ferry.html). 交换出发地和目的地, 选 4 人, 看合计票价和余票不足的提示. “查看班次”会把焦点带到时刻表. 示例只查班次, 没有下单或支付.

[Visit Komura](https://dribbble.com/shots/20509528--Visit-Komura-Travel-Landing-Page) 把标题留在山谷上方, [Zubox](https://dribbble.com/shots/11919522-Ecotourism-Website-Home-Page) 用横向展开的木屋呼应长标题. 渡轮页也借用大块天空容纳文字, 用白色查询栏连接海景与班次. 手机上裁掉远处的一段海面, 保留船、灯塔和完整站名.

| 桌面 | 手机 |
| --- | --- |
| [![海景、横向查询栏和四列班次表](../skills/flat/references/ferry.png)](../skills/flat/references/ferry.png) | [![保留船与灯塔, 每个班次占两行](../skills/flat/references/ferry-phone.png)](../skills/flat/references/ferry-phone.png) |

### 3. 数据多的时候怎样保持清楚

打开[回声排练室](../skills/flat/assets/studio.html). 先选周二和周六, 比较零预约和满场. 再选周四, 新增预约, 留空乐队名并保存, 检查焦点和错误提示. 填写名字后再保存, 当天柱形和全周总数会一起更新.

[Linear Insights](https://linear.app/docs/insights) 让图和明细共用一套辨认线索. [Google 日历](https://workspace.google.com/blog/product-announcements/time-refresh-introducing-new-look-and-features-google-calendar-web) 把详情浮在周视图上方. 排练室也给图表与明细留出连续空间, 只在录入时让对话框浮起来. 深色背景下, 面板与底色的明暗差能帮助看清边界.

| 一周排期 | 表单纠错 |
| --- | --- |
| [![带数值的可选星期柱图和当日排期](../skills/flat/references/studio.png)](../skills/flat/references/studio.png) | [![手机表单保留时段, 指出缺失的乐队名](../skills/flat/references/studio-error.png)](../skills/flat/references/studio-error.png) |

## 还可以这样用

| 需求 | 技能会关注什么 |
| --- | --- |
| `$flat 给骑行社做招新首页.` | 让骑行的方向引出活动和报名操作, 给标题留出干净的背景. 可看[单车示意图](../skills/flat/references/velo.png). |
| `$flat 重做天气应用, 保留原来的地点和预警.` | 当前天气用场景, 一周预报用小图标和可比较的值. 可看[天气示意图](../skills/flat/references/weather.png). |
| `$flat 只评审当前结账页, 不改代码.` | 从原画面指出哪些元素容易误点, 说明影响和改法, 标出尚未验证的行为. |
| `$flat 给我一套适合深色后台的 DESIGN.md 和 CSS 变量.` | 按项目调整表面明暗、文字、强调色、焦点和错误状态, 用实际控件举例. |
| `$flat 给观鸟活动画一张海报和一组小图标.` | 用鸟的姿态与枝叶的遮挡表现距离, 缩到小图标时重新取舍轮廓和细节. |
| `$flat 做三页介绍潮汐的幻灯片.` | 用同一条水线串联封面、原理图和数据页, 检查投影时能否读出数值. |

## 作品与复用

[40 个案例的观察笔记](../skills/flat/references/studies.md) 包含 5 个插画网站、11 个工具与交易界面、12 个移动案例和 12 个插画、标识与海报案例. 每条都附原作或团队页面, 说明具体看哪里、做新设计时如何取舍. 有些作品只借鉴局部做法, 作者未必用 Flat 2.0 称呼自己的风格. 外部链接供研究, 相关图像未打包进技能.

旅行卡片、单车和天气三张图为 AI 生成的风格示意, 数据和图形细节仅供构图参考. 其余预览来自上述三个原创离线页面. [海景](../skills/flat/assets/coast.svg)和[小图标](../skills/flat/assets/icon.svg)可以单独打开对比细节的取舍.

+ [设计规范](../skills/flat/references/DESIGN.md) 说明色彩、字体、层次和控件状态. [构图方法](../skills/flat/references/patterns.md) 说明如何处理不同媒介和任务.
+ 网页按顺序加载 [tokens.css](../skills/flat/assets/tokens.css) 和 [components.css](../skills/flat/assets/components.css). 在 `.flat` 容器内使用 `.fl-button.fl-primary`、`.fl-field` 和 `.fl-sheet`. 示例优先匹配本机字体, 未附字体文件.
+ 可选的[对比度脚本](../skills/flat/scripts/check_contrast.py) 只需 Python 3.6 及以上版本与标准库. 在仓库根目录运行以下命令, 分别检查默认主题和一对自定义颜色.

```sh
python3 skills/flat/scripts/check_contrast.py
python3 skills/flat/scripts/check_contrast.py '#201440' '#BDAAFF' --minimum 7
```

默认检查 12 组文字色与 4 组控件边界或焦点色. 自定义颜色用带引号的 `#RRGGBB`, 最低对比度可选 3、4.5 或 7, 默认 4.5. 退出码 0 表示通过, 1 表示对比度不足, 2 表示输入有误. 脚本只检查不透明纯色, 页面局部改色、渐变、图片和透明叠加效果需要另看实际渲染.
