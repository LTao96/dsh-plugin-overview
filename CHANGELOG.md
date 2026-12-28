# 更新记录

**简体中文** · [English](./CHANGELOG.en.md)

## 0.2.10

- 将 DSH 兼容范围扩大为 `>=0.2.1-rc.1 <0.5.0-0`，同时覆盖 DSH
  `0.2.1-rc.1` 至 `0.4.x`；继续使用顶层 `engines.dsh` 声明。
- 对照 DSH `0.2.1-rc.1` 和 `0.4.0-rc.1` 的插件 API 核对：插件管理器的
  列表/启停/更新方法、WebServer 路由、LLM `stream`、`agentDefaultModel`、
  `layout.selectPanel`、`ctx.slots` 和 Cordis 事件调用均使用带守卫的现有
  接口；旧版没有 `listVersions` 时仍会明确显示无法检查更新。
- 在 DSH `0.4.0-rc.1` 重新加载验证：bundle `0.2.10` 启用、
  `include:plugin-overview` 为 active、`settings.section` 中
  `plugin-overview` 占用者 active。
- 修正发布文档中的引擎字段位置为顶层 `engines.dsh`；manifest 测试更新为
  新的兼容范围。

## 0.2.9

- 总览顶部新增自身更新提示：通过 `pluginManager.listVersions` 检查
  `dsh-plugin-overview` 自身，有兼容新版本时显示版本和 npm 入口；不会把自身
  混进插件列表，也不会自动安装或切换版本。
- 只有非 `link:`、`file:`、`workspace:` 安装才自动检查自身；本地链接安装会在
  底栏标注「本地安装，不检查更新」。
- 更新摘要新增 `updateAvailable`，只有候选版本确实高于已安装版本时才提示更新。
- 底栏显示当前插件版本；新增版本比较和自身更新摘要测试，防止把旧版本或同版本
  误报为更新。

## 0.2.8

- 总览行与详情新增兼容性信息：当 `pluginManager.listBundles` 报告
  `incompatible-version` 或其他 bundle 错误时直接显示；健康诊断也会列出。
- 详情页新增「检查更新」：只读调用 `pluginManager.listVersions`，展示最新版本、
  可兼容的新版本、预发布/弃用标记与兼容要求；不会安装或切换版本。
- 检查结果在 Host 内缓存 5 分钟，插件市场链路异常或包不可更新时展示明确原因。
- 新增兼容性与更新摘要的单元测试。

## 0.2.7

- 将 DSH 兼容声明改为官方要求的顶层 `engines.dsh`，范围为 `^0.3.0-rc.1`，
  覆盖当前 DSH `0.3.0-rc.1`；移除不会被兼容性检查读取的 `dsh.engines`。
- 按 DSH 0.2.1 至 0.3.0 升级指南核对 Host/Client API：WebServer 路由默认认证、
  LLM 请求 `purpose` 可选、React 19 客户端运行时、`layout.selectPanel`、
  `agentDefaultModel.currentSelection` 与 `pluginManager` 方法均与现有实现兼容。
- 修正 README 中主侧栏顺序/隐藏存储位置的说明。
- 增加 manifest 兼容性回归测试。

## 0.2.6

- 主侧栏顺序/隐藏状态改存到 Host 的 `state.json`，重启后仍然生效。
- 侧栏控制器在插件加载时挂载，不必先打开「插件总览」才会应用隐藏状态。
- 启停、保存备注、改分组后的刷新改为静默刷新，保留当前列表和滚动位置。

## 0.2.5

- 主侧栏上下移动同时使用 CSS order 和真实 DOM 重排，兼容不按 order 排版的宿主。
- 隐藏入口时同时隐藏包裹层和内部按钮，使用 `display: none !important`。
- 恢复默认会同时清理这两层的样式。
- 「诊断侧栏」增加包裹层/按钮的标签、class、display 和 inline style。

## 0.2.4

- 修复主侧栏检测误把设置侧栏当成主侧栏的问题。
- 候选容器限制为 2-20 个按钮，避免设置页的几十个入口混入。
- 优先只列出 `sidebar.panellist` 对应的真实面板入口。
- 找不到主侧栏时仍保留「恢复默认」入口，避免隐藏状态无法恢复。

## 0.2.3

- 主侧栏顺序增加逐项显示/隐藏开关。
- 隐藏状态保存在 localStorage，和顺序一起恢复。
- 插件、设置、「更多」等核心入口禁止隐藏。
- 识别主侧栏按钮时同时使用文字、aria-label 和 title。

## 0.2.2

- 修复 bundle 启停后状态显示不更新的问题。
- bundle 已禁用时不再被 Loader 行的旧 `enabled` 状态覆盖。
- 禁用后 `activeRows` 归零；再次启用可以正确恢复。
- 启停后等待加载器状态稳定再刷新列表。

## 0.2.1

- 首页补充安装命令和 npm 链接。
- 补齐中英文 README / CHANGELOG。
- 增加 GitHub 与 npm 发布指南。

## 0.2.0

- 包名改为 `dsh-plugin-overview`。
- 补齐发布元数据、MIT 许可和 DSH 0.2.1-rc.x 的兼容范围。
- 状态迁移到 `$DSH_HOME/plugin-overview/state.json`；如果存在旧的
  `$DSH_HOME/plugin-control-center/state.json` 或
  `$DSH_HOME/plugin-dashboard/state.json`，首次启动会自动导入一次。
- 状态写入改为先写临时文件再原子替换。
- 安装/更新时的自动 AI 总结默认关闭，可在标题栏手动开启。
- 使用独立的 API 命名空间 `/plugin-overview/*`。
- 主面板入口和主侧栏顺序改为读取实时 `sidebar.panellist` 台账，
  不再写死 B站/Aurabot 等锚点。
- 视觉冲突检测改为根据包名、描述和 keywords 识别，不再依赖固定包名列表。
- 分组重命名改为内置输入框，不再使用 `window.prompt`。
- 增加 `node:test` 测试，覆盖状态归一化和视觉插件识别。
- 使用隔离的空 profile 验证过
  `dsh plugin --profile smoke add` 和 `dsh --dump-config`。
