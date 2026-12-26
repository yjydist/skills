# 现代包豪斯

[bauhaus](../skills/bauhaus/SKILL.md) 默认按今天常见的几何包豪斯风格设计。用少数大色块、清楚的切口、粗几何无衬线字和留白表达主题。只有明确要求历史复刻时，才采用 1920 年代德绍印刷品的处理方式。

![现代包豪斯海报组，回旋、折页、二重奏](../skills/bauhaus/references/modern-posters.png)

[查看可编辑的海报组](../skills/bauhaus/assets/editions.html)。三张海报展示了不同的配色选择。

+ **《回旋》把三原色放在图内。** 大小不同的四分之一圆共用一个圆心，外圈弧排小字，底部大字稳住画面。
+ **《折页》让图文分担颜色。** 红黄两块纸沿折线展开，蓝色竖排标题接住右上角的尖端。
+ **《二重奏》只用蓝黄两种彩色。** 两张侧脸错开，鼻尖之间的一段空白让人看出对话关系。

纯白 `#FFFFFF` 和米白 `#F1ECE1` 都可作整张底色。纯白适合突出锋利的切口，米白能缓和黑字和大块蓝色的反差。屏幕、纸品都可以用其中任一种。常用红 `#E2412C`、黄 `#F2C230`、蓝 `#2F57B0` 和近黑 `#171714`，是否用齐三原色取决于内容。保持纯色平涂和清晰边缘，省去渐变、投影和仿旧纸纹。

## 怎样调用

把 `skills/bauhaus/` 整个目录提供给客户端，保留相对路径。下文用 `$bauhaus` 表示调用。也可以直接指定[技能入口](../skills/bauhaus/SKILL.md)。只给主题和用途即可，技能会自行比较构图、选择底色和配色、检查实际渲染效果。

| 需求示例 | 设计时看什么 |
| --- | --- |
| `$bauhaus 设计一张陶艺开放日海报。` | 看[试作海报](../skills/bauhaus/references/modern-pottery.png)和[源文件](../skills/bauhaus/assets/pottery.svg)，壶嘴与水滴上下对齐，视线从壶移到碗，再落到标题。 |
| `$bauhaus 为观鸟手册做一组图标。` | 对照[六枚鸟类图标](../skills/bauhaus/references/modern-marks.png)和[矢量源文件](../skills/bauhaus/assets/marks.svg)，比较统一的眼睛与不同的喙、胸腹轮廓。 |
| `$bauhaus 给物理课做一页杠杆平衡的幻灯片。` | 看[演示页](../skills/bauhaus/references/modern-slide.png)和[源文件](../skills/bauhaus/assets/lecture.svg)，圆面积表示力的大小，圆心到支点的水平距离表示力臂。 |
| `$bauhaus 改造博客的文章列表和手机阅读页。` | 先看现有页面，再比较相同内容下的标题层级、换行、行宽与返回路径。 |
| `$bauhaus 评审这个结账流程，只给建议。` | 记录操作中的具体障碍、影响和修正建议，保留现有实现。 |
| `$bauhaus 为产品输出 DESIGN.md 和 CSS 变量。` | 结合真实内容定义颜色、字级、间距、组件状态和用法。 |

## 四个离线交互示例

用支持 CSS 容器查询和 JavaScript 的现代浏览器打开示例，无需联网或构建。下表最后一列可直接看成品。

| 示例 | 可以试的操作 | 参考图 |
| --- | --- | --- |
| [Afterimage 电影节](../skills/bauhaus/assets/poster.html) | 三角留白切出一道放映光。缩窄窗口，观察日期和按钮怎样移到镜头左边，再展开一场放映。 | [桌面](../skills/bauhaus/references/modern-festival.png) · [手机](../skills/bauhaus/references/modern-festival-phone.png) |
| [形与字阅读清单](../skills/bauhaus/assets/reference.html) | 米白底上打开文章，切换已读状态，对照变红的书页和数字。按 Esc 返回，刷新后重置。 | [阅读清单](../skills/bauhaus/references/modern-reading.png) |
| [Gridline 发电量仪表盘](../skills/bauhaus/assets/data.html) | 切换年份、发电量与占比，导出 CSV。图表、明细和导出共用示例数据，手机上按月逐行比较。 | [年度报告](../skills/bauhaus/references/modern-data.png) |
| [叠印设计节胸牌](../skills/bauhaus/assets/form.html) | 填写姓名，切换身份，查看图形变化并打印。白色表单和米白胸牌在同一画面中各有用途。 | [表单与胸牌](../skills/bauhaus/references/modern-badge.png) |

阅读清单可在地址末尾添加 `?mode=compact`、`?long=1`、`?empty=1` 或 `?mode=compact&long=1`，检查高密度、长标题和空列表。

## 设计依据与复核

+ [视觉参考指南](../skills/bauhaus/references/composition.md)按任务列出原创样张、可编辑源文件和当代项目链接。外部作品保留出处与观察，技能内的样张均为原创。早期对照图放在末尾，供研究局部问题时选用。
+ [设计规范](../skills/bauhaus/references/DESIGN.md)说明底色、文字、数据和操作状态的搭配。[场景指南](../skills/bauhaus/references/patterns.md)覆盖海报、图标、信息页、表单和演示。[评审指南](../skills/bauhaus/references/review.md)分别检查画面与可用性。
+ 网页先加载 [tokens.css](../skills/bauhaus/assets/tokens.css)，再加载 [components.css](../skills/bauhaus/assets/components.css)。在作用域根元素使用 `class="bh"` 显示白底，同一元素加上 `data-surface="paper"` 切换米白底。样例使用本机字体，实际字距和换行可能因设备而异。

在仓库根目录运行以下命令，分别检查内置前景和背景组合，以及红底黑字。

```sh
python3 skills/bauhaus/scripts/check_contrast.py
python3 skills/bauhaus/scripts/check_contrast.py '#000000' '#E2412C' --minimum 4.5
```

[对比度脚本](../skills/bauhaus/scripts/check_contrast.py)只检查不透明纯色。默认阈值为 4.5，也支持 3 和 7。退出码 0 表示达标，1 表示对比度不足，2 表示参数或调色板无效。运行时主题、图片和叠加背景仍需查看实际页面。
