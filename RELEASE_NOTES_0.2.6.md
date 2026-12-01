# dsh-plugin-overview v0.2.6

主侧栏隐藏跨重启持久化，以及启停刷新后的滚动位置修复。

## 修复

- 主侧栏顺序和隐藏状态从 `localStorage` 迁移到 Host 的
  `$DSH_HOME/plugin-overview/state.json`，重启后仍然生效。
- 侧栏控制器在插件加载时挂载，不必先打开「插件总览」才会应用隐藏状态。
- 旧版本同 origin 的 `localStorage` 会自动迁移；接口暂时不可用时不会用空
  状态覆盖已保存状态。
- 启停、保存备注、改分组后的刷新改为静默刷新，不再卸载表格，保留当前列表
  和滚动位置。
- 刷新失败时保留已有列表和错误提示，不再清空表格。

## 安装/更新

```bash
dsh plugin --profile <profile> add dsh-plugin-overview@0.2.6
```

已通过 `link:` 本地安装的 profile 不需要重新安装，重启 DSH Desktop 即可加载
新源码。

## 验证

- `npm run check` 通过
- `node:test` 6 项全部通过
- 新增 Host 路由测试，验证面板状态写入 `state.json` 并跨重启读取
- 旧端口 `localStorage` 无法跨 origin 恢复，升级后第一次启动需要重新取消
  勾选一次；之后会写入 Host 状态并跨重启保留
