# swiss 使用文档

调用 `$swiss` 后, 说清读者要看什么、做什么即可. 技能会为网站、App、图表、海报和图文版面选择构图, 自行检查实际效果. 有指定画幅、品牌色或必须保留的操作时, 一并说明.

## 安装与调用

+ 将 [skills/swiss/](../skills/swiss/) 整个目录提供给支持技能的客户端, 保留相对路径. 旧版用户需要将已保存的调用改为 `$swiss`, 文件路径改为 [skills/swiss/SKILL.md](../skills/swiss/SKILL.md).
+ [客户端配置](../skills/swiss/agents/openai.yaml) 包含技能名称、图标和默认提示词. 支持自动选择的客户端可以匹配明确的瑞士主义设计需求. 单独要求网格、极简风格或介绍设计史不应触发.
+ 设计和评审无需运行脚本. 实现界面时使用目标项目的构建和测试工具. 示例和配色检查工具都能独立使用, 无需安装其他技能.

## 请求示例

| 请求 | 预期结果 |
| --- | --- |
| `$swiss 做一个能切换周次的课表.` | 对齐日期和时段, 突出当前周. 手机优先展示选中日期的课程. |
| `$swiss 重做这个订单仪表盘.` | 替换原有渐变、圆角卡片和主题色, 按统计周期、实收金额和订单明细安排层级. 保留筛选、详情、返回和数据含义. |
| `$swiss 重做仪表盘, 保留品牌蓝 #0057B8 和渠道配色.` | 用品牌蓝替换默认强调色, 同步调整按钮状态. 保留渠道编码并补充文字或线型标识. |
| `$swiss 只评审登录页, 不改代码.` | 指出位置、使用影响和修改建议, 说明哪些交互尚未验证. |
| `$swiss 给这个产品生成 DESIGN.md 和 CSS 变量.` | 按项目输出设计规范、可复用的变量和控件状态示例. |
| `$swiss 为打击乐二重奏做一张 A3 海报.` | 从节奏或曲名中找构图依据, 远看能认出演出, 近看能找到时间地点. |
| `$swiss 把这篇建筑访谈排成中英双语专题.` | 同等重要的两种语言按段对齐, 窄屏按段配对, 保留照片中能辨认建筑的细节. |

## 从原作到实际版面

[作品分析与原图链接](../skills/swiss/references/studies.md) 按阅读任务组织. 外部作品保留作者和出处, 本地参考图来自技能中的原创示例. 下面的例子可以离线打开, 使用现代浏览器即可.

### 海报要从远处看见什么

在 [Poster House 的瑞士网格展](https://swissgrid.posterhouse.org/) 中, Josef Müller-Brockmann 为同一音乐会系列用了三种截然不同的办法. [1958 年版](https://swissgrid.posterhouse.org/wp-content/themes/swissgrid/assets/img/3.6.2-musica.jpg) 让大圆越过纸边, 节目压在页底. [1960 年 1 月版](https://swissgrid.posterhouse.org/wp-content/themes/swissgrid/assets/img/3.6.3-musica.jpg) 把关键信息标红, 嵌在同字号的文字里. [3 月版](https://swissgrid.posterhouse.org/wp-content/themes/swissgrid/assets/img/3.6.4-musica.jpg) 只在左半页留一个标题, 让它和右侧的人名对齐.

原创示例 [《相移》](../skills/swiss/assets/phase.html) 用相同文案做了两张海报. 左图用固定的黑色节拍衬托逐圈错位的红色节拍, 适合需要反复识别活动标记的场合. 右图靠标题起点逐行右移表现同一个动作, 适合优先记住演出名称的场合. 打印样式按两页 A3 设计, 换字或换字体后需复查断行与页数.

![《相移》图形版和文字版](../skills/swiss/references/phase-pair.png)

### 何时并排, 何时上下排列

+ [《Neue Grafik》创刊号](https://designreviewed.com/artefacts/neue-grafik-new-graphic-design-graphisme-actuel-no-01-1958/) 的三个语种共用左侧索引. 在 [《天光》双语专题](../skills/swiss/assets/oculus.html) 里切换双语、中文和英文, 观察照片左沿如何对齐语言切换和正文. [版面预览](../skills/swiss/references/oculus.webp) 使用 AI 生成的[楼梯井图像](../skills/swiss/assets/stairwell.webp).
+ 设计周日程中的英文是辅助译名, 直接放在对应中文下方. 比较[桌面版](../skills/swiss/references/programme.png)和[手机版](../skills/swiss/references/programme-phone.png), 看地点如何给标题让位, 同时保持时间列可扫读.
+ 图书馆取书时, [查询成功](../skills/swiss/references/pickup-result.png)先显示醒目的架位, 再按房间和方位分行排地点. [查无结果](../skills/swiss/references/pickup-miss.png)时保留输入和焦点, 移除旧架位, 在取书码旁说明如何纠正.

### 数据变化时, 哪些位置应该保持不动

[瑞士联邦铁路旅客信息系统手册](https://www.lars-mueller-publishers.com/fahrgastinformationssystempassenger-information-system-0) 让长短不一的站名共用稳定的起点. 在 [沿江绿道流量图](../skills/swiss/assets/data.html) 中切换早、中、晚三个时段, 站名与顺序固定, 两侧条形共用 0–1,500 辆次的刻度. [桌面版](../skills/swiss/references/flow.png) 的数字在两端, [手机版](../skills/swiss/references/flow-phone.png) 把数字移到条形上方. 蓝色只表示西行, 去掉颜色仍可按方向和数字比较.

## 视觉规则与复用

默认使用纯白背景 `#FFFFFF`、墨黑正文 `#111111`、灰色辅助文字 `#595959` 和红色强调 `#E10600`. 照片或数据承担视觉重心时可省去红色. 当红色会被误读成亏损或错误时, 用字重、位置和分隔线突出重点. 保留必要的功能色及图表编码.

[设计规范](../skills/swiss/references/DESIGN.md) 给出中英文排版、配色和控件状态. [布局示例](../skills/swiss/references/patterns.md) 说明展示页、数据工具、阅读页、表单和固定画幅的组织方式. 字体优先按全名匹配本机已安装的字形, 不附带字体文件. 验收时查看实际显示的中英文和数字.

网页先加载 [tokens.css](../skills/swiss/assets/tokens.css), 再加载 [components.css](../skills/swiss/assets/components.css). 在 `.swiss` 内放置 `.sw-page`, 用 `.sw-grid` 排列内容. 网格默认 4 列, 容器宽度达到 768px 时切换为 8 列, 达到 1024px 时切换为 12 列. 可用 `.sw-primary`、`.sw-field` 和 `.sw-table` 复用按钮、表单和表格样式.

## 体验设计周日程

在支持 JavaScript、CSS 容器查询和原生对话框的现代浏览器中打开 [reference.html](../skills/swiss/assets/reference.html). [reference.js](../skills/swiss/assets/reference.js) 只负责这个示例的交互, 使用虚构数据.

1. 选择日期, 点击场次标题查看时间和地点. 在详情中加入收藏, 按 `Esc` 返回原场次.
2. 切换到我的收藏, 点击书签取消收藏. 取消最后一条收藏后可通过 "查看全部活动" 返回.
3. 在网址末尾添加 `?long=1` 查看双语长标题, 或添加 `?empty=1` 从空收藏开始. 可组合使用. 刷新后收藏重置.

## 检查对比度

[检查脚本](../skills/swiss/scripts/check_contrast.py) 使用 Python 3.6 及以上版本和标准库. 在仓库根目录运行以下命令, 分别检查内置配色和自定义的文字色与背景色.

```sh
python3 skills/swiss/scripts/check_contrast.py
python3 skills/swiss/scripts/check_contrast.py '#FFFFFF' '#E10600' --minimum 4.5
```

独立安装后可在技能目录运行 `python3 scripts/check_contrast.py`. 无参数时从本技能的 CSS 中读取 7 组前景与背景色. 自定义颜色使用带引号的 `#RRGGBB`. 阈值可选 `3`、`4.5` 或 `7`, 默认 `4.5`. 退出码 0 表示通过, 1 表示对比度不足, 2 表示参数或配色文件有误.

脚本只检查不透明纯色. 对照片和透明背景要检查合成后的颜色. 实际页面还需验证键盘焦点、缩放、窄屏换行和主要操作.
