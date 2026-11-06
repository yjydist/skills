# Spec Delta

## MODIFIED Requirements

### Requirement: 描述作为触发规则

description MUST 使用 English 作为自然语言, 同时说明做什么和何时使用, 并包含对应用户请求的具体对象, 动作或格式词. 即使目标用户的日常请求或触发语料使用中文或中英混用, description MUST 仍以英文编写, 并将请求中的任务动作, 对象和交付物映射为准确的英文触发短语. 描述 MUST 能与同级 skill 区分: 仅凭同级 skill 的描述集合, 目标请求只应定位到本 skill. 何时使用的信息 MUST 写入 description, MUST NOT 只出现在正文.

#### Scenario: 同级竞争

- **WHEN** 另一个 skill 的描述同样能匹配目标请求
- **THEN** 调整描述或职责边界, 直到只有一个 skill 匹配

#### Scenario: 描述只写主题

- **WHEN** description 只说明领域, 不含触发语境
- **THEN** 补充用户可能使用的请求措辞和具体对象

#### Scenario: 中文用户请求下的英文描述

- **WHEN** 目标用户的真实请求与触发语料为简体中文或中英混用
- **THEN** description 仍使用 English 编写做什么与何时使用, 覆盖对应的英文动作, 对象与格式词, 并能由中文或中英混用触发语料唯一定位到本 skill
