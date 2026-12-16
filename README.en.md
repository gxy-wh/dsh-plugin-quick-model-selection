# Quick model selection

[简体中文](README.md)

With several models available, switching takes a few steps: open the model list, find the model you want, then choose its reasoning effort. Switching back and forth means repeating those clicks.

This plugin adds three presets to DeepSeek Harness (DSH): **Fast / Balanced / Deep**. Set up your usual model and reasoning combinations once, then apply them with a preset button or keyboard shortcut. It saves a few repeated steps. You can add further presets, up to five. Every preset can be renamed and dragged into a new order.

Each preset can use any provider and model in your current DSH catalog. Configure them however you like. During a conversation, only the current model appears in the footer; open it when you want to switch. After a successful selection, DSH also saves it as the default for subsequent new conversations.

## Interface

- **New conversations with no messages:** horizontal cards above the composer show each preset's name, model, and reasoning effort. Configuration can expand inline. There are three presets by default, and at most five.
- **Conversations with messages:** a single current-model pill sits beside the model / step information bar. Click it to reveal the preset cards; choosing one closes the panel. Narrow windows prioritize the current model's name.
- **Current selection:** the matching card has a highlighted border, background, and check mark. Unavailable presets cannot be applied. The panel supports arrow keys, Home / End, Escape, and closing on outside clicks.

### Conversation footer: only the current model

![Current-model pill beside the step count and usage information in the conversation footer](docs/screenshots/current-model-pill.png)

### Click to open: preset cards with the current choice highlighted

![Horizontal Fast, Balanced, and Deep preset cards, with Balanced highlighted and checked](docs/screenshots/preset-cards.png)

### Preset configuration

![Configuration form for choosing each preset's model provider, model, and reasoning effort](docs/screenshots/preset-settings.png)

> Models in the screenshots are user-configured examples, not the plugin defaults or bundled models. The configuration screenshot shows the original three presets, without the current name fields or drag handles; the limit of five presets and the rename and reorder features are current behavior. Your available choices depend on the providers and accounts configured in DSH.

## Installation

Declares compatibility with DSH `^0.3.0-rc.1`; tested with `0.3.0-rc.2`.

### Install from GitHub

1. In DSH, open **Plugins → Add plugin**.
2. Enter this Git URL and install:

   ```text
   git+https://github.com/gxy-wh/dsh-plugin-quick-model-selection.git
   ```

3. Enable **Quick model pick**.

### Install from a local directory

```sh
git clone https://github.com/gxy-wh/dsh-plugin-quick-model-selection.git
```

In DSH's **Plugins → Add plugin**, select the clone's **absolute local directory**, then enable the plugin. For example, on Windows use `C:\Projects\dsh-plugin-quick-model-selection`. No external dependencies or build step are required.

## Configuration and usage

1. Open **Plugins → Installed plugins → Quick model pick**. In an empty conversation, you can also choose **Choose models** below the cards. In an existing conversation, click the current-model pill and choose **Manage presets**.
2. Choose a model for each preset. Model options include the provider, so models with the same name remain distinguishable. Choose **Add preset** for another one, up to five. Every preset can be renamed. Drag the handle on the left to reorder it, or focus the handle and use the up and down arrow keys. Added presets can be removed; Fast, Balanced, and Deep stay.
3. Select a reasoning effort supported by that model, then click **Save**. Adding, removing, renaming, or reordering also takes effect only after saving. Closing the configuration before saving keeps the draft; the cards and shortcuts keep showing the saved configuration.
4. Return to a conversation and apply a preset using its button or shortcut.

Saving preset configuration and applying a preset are separate operations. After saving, choose a preset to change the current conversation's model selection.

When a name is left empty, the original three presets keep Fast / Balanced / Deep, and added presets show a position name such as Preset 4.

The initial configuration is listed below. Availability depends on your current model catalog.

| Preset | Model ID | Reasoning effort ID |
| --- | --- | --- |
| Fast | `deepseek-flash` | `low` |
| Balanced | `deepseek-flash` | `high` |
| Deep | `deepseek-v4-pro` | `max` |

These defaults do not install models or add providers. If a model or reasoning effort is missing from your catalog, choose an available combination in the settings. Reasoning effort options depend on the provider and model. Models without adjustable reasoning effort use **Default**.

## Keyboard shortcuts

| Platform | Fast | Balanced | Deep |
| --- | --- | --- | --- |
| Windows desktop / Web | `Ctrl+Alt+1` | `Ctrl+Alt+2` | `Ctrl+Alt+3` |
| macOS desktop / Web | `Cmd+Option+1` | `Cmd+Option+2` | `Cmd+Option+3` |
| Linux desktop | `Ctrl+Alt+1` | `Ctrl+Alt+2` | `Ctrl+Alt+3` |
| Linux Web | No default binding | No default binding | No default binding |

The 1 through 3 in the table refer to positions in the saved order. On platforms that have a default binding, the fourth and fifth presets use the same modifiers with `4` and `5` (for example, `Ctrl+Alt+4` and `Ctrl+Alt+5` on Windows). Linux Web still has no default binding. Those shortcuts are not registered until the presets exist. Dragging a preset, or removing one in the middle, renumbers the shortcuts to match the current order, from 1 through 5.

To change the bindings, open **Settings → Keyboard shortcuts** and search for **model preset**. In the Chinese interface, search for **模型预设**. A renamed preset is listed under its name and is still found with that search term. The screenshots show the default three presets and do not include the newer name fields or drag handles.

Shortcuts work while typing in the composer and apply to the currently displayed conversation. When another main panel, such as Plugins, is open, they do not change a conversation in the background.

## Storage and availability

- **Preset configuration** is stored in `localStorage` on the current device and application origin. It does not sync across devices or origins. Desktop, different browsers, and different Web addresses may have separate settings. Clearing this storage restores the initial presets. Saved order and names are remembered too.
- **Conversation model selection** is saved through DSH's selection operation. After a successful selection, DSH uses it as the default for subsequent new conversations. This is separate from the preset configurations stored locally by the plugin. Older saves that contain only the original three presets still load. The list format is written the next time you save.
- Once a provider is explicitly saved, an offline provider or unavailable model / reasoning effort will not silently switch the preset to another provider. Check your DSH account and provider settings, or reconfigure the preset.
- You can retry model catalog failures. Use **Retry selection** after a selection failure, or **Reload models** after a model list failure.
- Refreshing the configuration's model list keeps its controls and draft edits in place, with saving paused until refresh completes. A save failure displays an error and keeps the draft.

## Development checks

The plugin loads JavaScript modules directly and needs no external dependencies or build step. With Node.js installed, run from the repository directory:

```sh
npm test
npm run check
```

`npm test` runs contract tests with the built-in Node.js test runner. `npm run check` checks the syntax of the client and Host entry points. Verify interface behavior and platform shortcuts in the corresponding DSH environment as well.
