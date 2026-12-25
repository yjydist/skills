# bauhaus 使用文档

用 [bauhaus](../skills/bauhaus/SKILL.md) 设计、改造或评审 Web 界面. 选定技能后, 只需说明产品要让人做什么. Agent 根据内容、使用频率、操作复杂度和观看距离决定构图、用色、字体与交互方式.

将 `skills/bauhaus/` 整个目录提供给客户端, 保留相对路径. 下文用 `$bauhaus` 表示调用. 支持其他调用方式的工具可直接指定入口文件. [客户端配置](../skills/bauhaus/agents/openai.yaml) 包含名称、图标和默认提示词. 项目本身沿用原有技术栈和测试工具.

## 怎样提需求

| 请求 | 设计重点 |
| --- | --- |
| `$bauhaus 给骑行社做一个能报名的招新首页.` | 从骑行轨迹或车轮结构中提取形状, 让活动信息和报名入口进入同一条阅读路径. |
| `$bauhaus 做一个按区域查延迟和告警的监控后台.` | 让主图承担视觉重心, 保留紧凑的筛选和明细, 将数据分类与告警状态区分开. |
| `$bauhaus 改造我的博客.` | 先看原页, 识别可保留的刊头、字形或导航. 对照改造前后的文章层级、阅读行宽和手机换行. |
| `$bauhaus 设计登录页, 只给方案.` | 说明标题、字段、辅助信息与错误状态的组织方式, 不改代码. |
| `$bauhaus 给校园比赛做一个现场投屏的计分界面.` | 让比分在远处也可辨认, 固定队名与时间的位置, 区分观众看到的画面和记分员的操作区. |
| `$bauhaus 评审这个结账流程, 不改文件.` | 结合原画面定位问题, 说明影响和修正方法, 保留现有实现. |
| `$bauhaus 为产品输出 DESIGN.md 和 CSS 变量.` | 提供结合实际界面的设计规范、变量与使用示例. |

## 看四个可操作的例子

在支持 CSS 容器查询、容器单位和 JavaScript 的现代浏览器中直接打开以下文件. 示例使用本地内容, 无需服务器、联网、安装依赖或构建.

| 示例 | 可以试的操作 | 观察重点 |
| --- | --- | --- |
| [Afterimage 电影节](../skills/bauhaus/assets/poster.html) | 跳到节目单, 展开场次或查看入场说明 | 胶片斜线与错位的两行标题一起组织首屏, 向下过渡到时间表. |
| [形与字阅读清单](../skills/bauhaus/assets/reference.html) | 筛选、阅读、切换已读状态, 按 Esc 返回 | 书页和数字同步显示进度, 窄屏与紧凑布局保留有用的图形. 刷新后重置. |
| [Gridline 发电量仪表盘](../skills/bauhaus/assets/data.html) | 切换年份、发电量与占比, 导出 CSV | 黑底总量与三色堆叠柱形成对照. 图表、明细和导出共用一份示例数据, 手机上按月逐行比较. |
| [叠印设计节胸牌](../skills/bauhaus/assets/form.html) | 填写姓名、切换身份、查看预览并打印 | 黄色区域承载实物预览, 图形随身份变化. 输入内容仅供本页使用. |

阅读清单支持在地址末尾添加 `?mode=compact`, `?long=1`, `?empty=1` 或组合参数 `?mode=compact&long=1`. 观察调节密度和内容长度后哪些对齐关系仍然成立.

## 设计依据与复用

+ [构图研究](../skills/bauhaus/references/composition.md) 链接到 Bauhaus-Archiv、MoMA、Letterform Archive 等机构的作品和现代网站案例. 从中提取视觉关系, 在实际产品中重新构图.
+ [设计规范](../skills/bauhaus/references/DESIGN.md) 区分必须保持的品质、可用的起点和可调参数. 红、蓝、黄都可参与主体构图, 也可只用其中一两种. 背景、面积、字阶和分栏都随内容调整.
+ [使用场景](../skills/bauhaus/references/patterns.md) 说明何时突出插图、功能图形或数据, 以及如何处理高频操作、长文、表单与现场演示.
+ 原生网页可先加载 [tokens.css](../skills/bauhaus/assets/tokens.css), 再加载 [components.css](../skills/bauhaus/assets/components.css). 将 `.bh` 设在作用区域根节点, 按需使用 `.page` 和 `.grid`. `data-mode="compact"` 调整密度. 阅读清单特有的布局和行为分别在 [reading.css](../skills/bauhaus/assets/reading.css) 和 [reference.js](../skills/bauhaus/assets/reference.js). 其他技术栈可将相同职责映射到项目组件.

## 验收

按[视觉审查流程](../skills/bauhaus/references/review.md) 在改造前实际查看原界面, 确定保留、优化和重做的部分. 有浏览器时, 必须渲染并查看宽屏、窄屏与关键状态的截图. 对照原图和高质量参考, 检查重心、张力、层级、留白和风格辨识度. 修正后重新查看. 缺少可查看的画面时, 说明哪些判断尚未验证.

功能、键盘、响应式和无障碍检查单独进行. 可选的[对比度脚本](../skills/bauhaus/scripts/check_contrast.py) 仅使用 Python 3.6+ 标准库. 在仓库根目录运行以下命令, 分别检查默认配色和指定色对.

```sh
python3 skills/bauhaus/scripts/check_contrast.py
python3 skills/bauhaus/scripts/check_contrast.py '#171714' '#F9C832' --minimum 4.5
```

在技能目录下改用 `python3 scripts/check_contrast.py`. 阈值支持 `3`, `4.5` 和 `7`, 默认 `4.5`. 退出码 0 表示达标, 1 表示对比度不足, 2 表示参数或调色板无效. 脚本只检查不透明纯色, 不解析运行时主题、图片和叠加背景. 这些情况需要结合实际渲染复核.
