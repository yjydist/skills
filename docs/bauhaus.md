# bauhaus 使用文档

选用 `bauhaus` 就确定了视觉风格. 只要说明页面给谁用, 要看什么或做什么, skill 就会决定配色, 字体, 布局和控件样式. 不需要提供参考图或选择设计参数.

页面和输入框默认使用纯白背景 `#FFFFFF`, 阅读页也一样. 只有明确要求暖白底, 复古风格或纸张质感时, 才使用暖白 `#F7F3E8`.

改造已有界面时, skill 会在指定范围内替换原有品牌色, 字体, 圆角, 渐变, 阴影和卡片布局, 保留真实内容, 数据, 权限, 路由和操作结果.

## 使用前提

+ 将 [SKILL.md](../skills/bauhaus/SKILL.md) 所在的 `skills/bauhaus/` 整个目录提供给工具, 保留相对路径. 下文用 `$bauhaus` 表示调用. 支持 `@bauhaus` 的工具也可以用该写法, 或直接指定入口文件路径.
+ [OpenAI 客户端配置](../skills/bauhaus/agents/openai.yaml) 提供显示名称, 图标, 默认提示词和调用策略. 其他工具可以忽略它, 直接读取入口和配套文件.
+ 设计与评审本身没有运行时, 最低版本或外部程序要求. 整个 skill 无需安装第三方包, 构建或认证. 实际项目沿用自己的构建和测试环境.
+ 仅预览交互示例需要启用 JavaScript 并支持 CSS 容器查询和容器单位的浏览器. 仅运行对比度脚本需要 Python 3.6 及以上版本和标准库. [运行前提](../skills/bauhaus/SKILL.md#prerequisites) 提供了浏览器, POSIX shell 和 PowerShell 检查命令.

## 调用示例

| 请求 | 预期结果 |
| --- | --- |
| `$bauhaus 给骑行社做一个招新首页, 让人能报名.` | 展示型布局, 标题和报名入口与自行车主题的几何构图相呼应. |
| `$bauhaus 做一个监控后台, 能按区域查看请求量, 延迟和告警.` | 紧凑型布局, 对齐筛选项和指标, 图表标明单位和时间范围, 告警用文字或图形辅助颜色. |
| `$bauhaus 把我的博客改成包豪斯风格.` | 阅读型布局, 突出篇名, 控制正文行宽, 保留目录和文章导航. |
| `$bauhaus 重新设计这个登录页.` | 表单优先, 标签常驻, 出错时就近提示, 手机上优先显示输入与提交区域. |
| `$bauhaus 只评审当前页面, 不要改代码.` | 按位置说明问题, 对使用的影响及修改建议, 保持文件不变. |
| `$bauhaus 为这个产品生成 DESIGN.md 和 CSS 设计变量.` | 输出适用于产品的设计规范, 变量和组件示例. |

## 体验阅读清单

用浏览器直接打开 [reference.html](../skills/bauhaus/assets/reference.html). 试着筛选未读文章, 打开详情并标为已读, 或按 `Esc` 返回. 阅读进度只保留在当前页面, 刷新后重置.

在地址末尾添加 `?mode=compact` 可切换紧凑布局, `?long=1` 可查看长标题, `?empty=1` 可查看未读列表为空的状态. 也可以组合使用, 如 `?mode=compact&long=1`.

在网页中复用时, 先加载 [tokens.css](../skills/bauhaus/assets/tokens.css), 再加载 [components.css](../skills/bauhaus/assets/components.css). 用 `.bh` 包住 `.page`, 需要紧凑布局时在 `.bh` 上添加 `data-mode="compact"`. [reference.js](../skills/bauhaus/assets/reference.js) 只负责阅读清单的交互. 其他技术栈可参考 [设计规范](../skills/bauhaus/references/DESIGN.md) 和 [页面布局](../skills/bauhaus/references/patterns.md).

## 检查文字对比度

在仓库根目录运行 [检查脚本](../skills/bauhaus/scripts/check_contrast.py). 第一条检查 7 组内置配色, 第二条检查自定义的文字色和背景色.

```sh
python3 skills/bauhaus/scripts/check_contrast.py
python3 skills/bauhaus/scripts/check_contrast.py '#171714' '#FFFFFF' --minimum 4.5
```

在 skill 目录中用 `python3 scripts/check_contrast.py`, 其他位置使用脚本的绝对路径. PowerShell 中可将 `python3` 换成 `python`. 两个色值使用带引号的 `#RRGGBB`. `--minimum` 支持 `3`, `4.5` 和 `7`, 默认值为 `4.5`.

全部通过时退出码为 0, 出现 `FAIL` 时为 1, 参数错误时为 2. 脚本只比较不透明纯色, 不扫描页面. 图片和半透明背景要另行核对合成后的颜色. 实现后可从 390px 和 1440px 两种宽度开始检查长标题, 键盘焦点, 内容溢出和主要操作.
