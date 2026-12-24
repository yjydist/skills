# swiss 使用文档

调用 `$swiss` 后, 说清用户要看什么、做什么即可. 技能会为网站、App、仪表盘、组件和原型选择瑞士主义的网格、字体、配色和交互样式.

## 安装与调用

+ 将 [skills/swiss/](../skills/swiss/) 整个目录提供给支持技能的客户端, 保留相对路径. 旧版用户需要将已保存的调用改为 `$swiss`, 文件路径改为 [skills/swiss/SKILL.md](../skills/swiss/SKILL.md).
+ [客户端配置](../skills/swiss/agents/openai.yaml) 包含技能名称、图标和默认提示词. 支持自动选择的客户端可以根据瑞士主义界面需求匹配. 单独要求网格、极简风格或平面排版不应触发.
+ 设计和评审无需运行脚本. 实现界面时使用目标项目的构建和测试工具. 示例和配色检查工具都能独立使用, 无需安装其他技能.

## 请求示例

| 请求 | 预期结果 |
| --- | --- |
| `$swiss 做一个能切换周次的课表.` | 对齐日期和时段, 突出当前周. 手机优先展示选中日期的课程. |
| `$swiss 重做这个订单仪表盘.` | 替换原有渐变、圆角卡片和主题色, 按统计周期、实收金额和订单明细安排层级. 保留筛选、详情、返回和数据含义. |
| `$swiss 重做仪表盘, 保留品牌蓝 #0057B8 和渠道配色.` | 用品牌蓝替换默认强调色, 同步调整按钮状态. 保留渠道编码并补充文字或线型标识. |
| `$swiss 只评审登录页, 不改代码.` | 指出位置、使用影响和修改建议, 说明哪些交互尚未验证. |
| `$swiss 给这个产品生成 DESIGN.md 和 CSS 变量.` | 按项目输出设计规范、可复用的变量和控件状态示例. |

## 视觉规则与复用

默认使用纯白背景 `#FFFFFF`、墨黑正文 `#111111`、灰色辅助文字 `#595959` 和红色强调 `#E10600`. 当红色会被误读成亏损或错误时, 用字重、位置和分隔线突出重点. 保留必要的功能色及图表编码.

[设计规范](../skills/swiss/references/DESIGN.md) 给出中英文排版、配色和控件状态. [布局示例](../skills/swiss/references/patterns.md) 说明展示页、数据工具、阅读页和表单的组织方式.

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
