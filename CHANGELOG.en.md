# Changelog

[简体中文](./CHANGELOG.md) · **English**

## 0.2.10

- Widened the DSH compatibility range to `>=0.2.1-rc.1 <0.5.0-0`, covering DSH
  `0.2.1-rc.1` through `0.4.x`, still declared in top-level `engines.dsh`.
- Audited the plugin API surface against DSH `0.2.1-rc.1` and `0.4.0-rc.1`:
  plugin-manager list/toggle/update methods, WebServer routes, `llm.stream`,
  `agentDefaultModel`, `layout.selectPanel`, `ctx.slots`, and Cordis event calls
  use guarded interfaces available in both versions; older versions without
  `listVersions` still report that update checks are unavailable.
- Reloaded under DSH `0.4.0-rc.1`: bundle `0.2.10` enabled,
  `include:plugin-overview` active, and the `plugin-overview` occupant in
  `settings.section` active.
- Fixed the publish guide's engine field location and updated the manifest
  range test.

## 0.2.9

- Added a self-update banner: the overview checks `dsh-plugin-overview` itself via
  `pluginManager.listVersions` and, when a compatible newer version exists, shows
  the versions and npm link. Self never enters the plugin list, and nothing is
  installed or switched automatically.
- Automatic self-checks only run for non-local installs (not `link:`, `file:` or
  `workspace:`). Local linked installs are marked “local install, not checked” in
  the footer.
- Update summaries now expose `updateAvailable`; a candidate must be strictly
  newer than the installed version to prompt.
- The footer shows the current version. Added tests for version comparison and
  self-update summaries so older or equal versions are not reported as updates.

## 0.2.8

- Rows and details now surface compatibility information from
  `pluginManager.listBundles` (`incompatible-version` and other bundle errors),
  and the health check reports them too.
- Added a read-only “Check updates” action in details. It calls
  `pluginManager.listVersions` and shows the latest version, newest compatible
  update, prerelease/deprecation markers and compatibility requirements. It
  never installs or switches versions.
- Successful checks are cached in the Host for five minutes; unupdatable
  plugins and registry failures show a clear reason.
- Added unit tests for compatibility mapping and update summaries.

## 0.2.7

- Moved the DSH compatibility declaration to the official top-level
  `engines.dsh` field (`^0.3.0-rc.1`, covering the current DSH `0.3.0-rc.1`)
  and removed the unread `dsh.engines` field.
- Audited the Host/Client API surface against the DSH 0.2.1 → 0.3.0 upgrade
  guides: authenticated WebServer routes, optional LLM request `purpose`,
  React 19 client runtime, `layout.selectPanel`,
  `agentDefaultModel.currentSelection`, and `pluginManager` methods remain
  compatible with the implementation.
- Corrected the README note about where main-sidebar order/visibility is stored.
- Added a regression test for the manifest compatibility declaration.

## 0.2.6

- Main-sidebar order/visibility now lives in the host `state.json`, so it
  survives a restart.
- The sidebar controller mounts when the plugin loads, instead of waiting for
  the overview settings page to open.
- Toggle/note/group refreshes are quiet and keep the current list and scroll
  position.

## 0.2.5

- Main-sidebar moves now use CSS order and real DOM reordering, for hosts that
  ignore order.
- Hiding an entry hides both the wrapper and the inner button with
  `display: none !important`.
- Reset clears both layers.
- The sidebar diagnostic now records wrapper/button tag, class, display and
  inline style.

## 0.2.4

- Fixed the main-sidebar detector incorrectly selecting the settings sidebar.
- Limited candidates to 2-20 buttons so the settings sections cannot win.
- Only list entries that match the live `sidebar.panellist` labels.
- Keep the “Reset” action available when the main sidebar cannot be found.

## 0.2.3

- Added per-entry show/hide controls to main-sidebar ordering.
- Visibility persists in localStorage together with the order.
- Core entries (Plugins, Settings, More) cannot be hidden.
- Main-sidebar buttons are recognized by text, aria-label and title.

## 0.2.2

- Fixed stale enabled/disabled state after toggling a bundle.
- A disabled bundle is no longer overridden by stale `enabled: true` loader
  rows.
- `activeRows` becomes zero when disabled and restores correctly when enabled.
- Wait briefly for the loader tree to settle before refreshing the list.

## 0.2.1

- Added the install command and npm link to the README.
- Completed the Chinese/English README and CHANGELOG.
- Added GitHub and npm publishing guides.

## 0.2.0

- Renamed the package to `dsh-plugin-overview`.
- Added publish metadata, MIT license, and a compatibility range for DSH
  0.2.1-rc.x.
- Moved state to `$DSH_HOME/plugin-overview/state.json`; on first start the old
  `$DSH_HOME/plugin-control-center/state.json` or
  `$DSH_HOME/plugin-dashboard/state.json` is imported once.
- State writes now use a temporary file and atomic rename.
- Automatic AI summaries on install/update are off by default; enable them from
  the header.
- New isolated API namespace `/plugin-overview/*`.
- Main-panel shortcuts and main-sidebar order now resolve from the live
  `sidebar.panellist` ledger instead of hardcoded Bilibili/Aurabot anchors.
- Visual-conflict detection uses package names/descriptions/keywords instead of
  a fixed package list.
- Group rename uses an inline editor instead of `window.prompt`.
- Added `node:test` coverage for state normalization and visual detection.
- Verified installation into an isolated empty profile with
  `dsh plugin --profile smoke add` and `dsh --dump-config`.
