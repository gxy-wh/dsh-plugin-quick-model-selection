window.__ModuleLoader__.load({
  id: '@local/quick-model',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const STORAGE_KEY = 'dsh.quick-model.presets.v1';

    const DEFAULTS = [
      { id: 'fast', model: 'deepseek-flash', effort: 'low', label: 'fast', code: 'Digit1' },
      { id: 'balanced', model: 'deepseek-flash', effort: 'high', label: 'balanced', code: 'Digit2' },
      { id: 'deep', model: 'deepseek-v4-pro', effort: 'max', label: 'deep', code: 'Digit3' },
    ];
    const EMPTY_KEYS = Object.freeze([]);
    const NS = 'local.quickModel';

    const copy = {
      en: {
        title: 'Model presets',
        compactTitle: 'Presets',
        menuTitle: 'Choose a preset',
        manage: 'Manage presets',
        fast: 'Fast',
        balanced: 'Balanced',
        deep: 'Deep',
        addPreset: 'Add preset',
        removePreset: 'Remove',
        presetName: 'Name',
        extraPreset: 'Preset {n}',
        shortcutExtra: 'Apply model preset {n}',
        maxPresets: 'Five presets is the maximum.',
        keptDefaults: 'Fast, Balanced, and Deep stay. Every preset can be renamed and dragged into a new order. Added presets can be removed.',
        reorder: 'Reorder',
        reorderHint: 'Drag to reorder. Up and down arrows move it too.',
        unavailable: 'Not in the catalog',
        loading: 'Loading models…',
        refreshing: 'Refreshing models… Your edits are kept.',
        missing: 'Model list is not ready.',
        failed: 'Could not apply this choice.',
        saveFailed: 'Could not save. Your edits are still here.',
        catalogFailed: 'Could not load the model list.',
        noModels: 'No models are available. Check your account or provider settings, then retry.',
        retry: 'Retry',
        retrySelection: 'Retry selection',
        reloadModels: 'Reload models',
        defaultEffort: 'Default',
        unsaved: 'Changes have not been saved.',
        unsavedHint: 'Changes have not been saved. Cards and shortcuts stay as they are until you save.',
        close: 'Close',
        shortcutsFailed: 'Shortcuts are unavailable:',
        shortcutFast: 'Apply Fast model preset',
        shortcutBalanced: 'Apply Balanced model preset',
        shortcutDeep: 'Apply Deep model preset',
        inUse: 'This session is in use by another DSH. Quit the other one and try again.',
        configure: 'Choose models',
        done: 'Done',
        model: 'Model',
        effort: 'Effort',
        save: 'Save',
        saved: 'Saved on this device.',
        shortcutHint: 'Change the keys in Settings, Keyboard shortcuts.',
        summary: 'After you save, shortcuts follow this list from top to bottom: Ctrl+Alt+1 through 5. Linux Web has no default binding.',
        pageHint: 'Each preset has a model and a reasoning effort. Add up to five. Save keeps the choice on this device.',
      },
      zh: {
        title: '模型预设',
        compactTitle: '预设',
        menuTitle: '选择模型预设',
        manage: '管理预设',
        fast: '快速',
        balanced: '均衡',
        deep: '深入',
        addPreset: '添加预设',
        removePreset: '移除',
        presetName: '名称',
        extraPreset: '预设 {n}',
        shortcutExtra: '应用模型预设 {n}',
        maxPresets: '最多 5 个预设。',
        keptDefaults: '快速、均衡、深入会保留。每一档都可以改名，也可以拖动排序。新加的预设可以移除。',
        reorder: '排序',
        reorderHint: '拖动可以调整顺序，上下方向键也可以。',
        unavailable: '当前目录没有这个模型',
        loading: '正在加载模型…',
        refreshing: '正在刷新模型列表，修改会保留。',
        missing: '模型列表还没准备好。',
        failed: '这次选择没有生效。',
        saveFailed: '保存失败，修改还保留在这里。',
        catalogFailed: '模型列表加载失败。',
        noModels: '没有可用模型，请检查账号或模型提供方设置后重试。',
        retry: '重试',
        retrySelection: '重试选择',
        reloadModels: '重新加载模型',
        defaultEffort: '默认',
        unsaved: '修改尚未保存。',
        unsavedHint: '修改尚未保存。保存之后，卡片和快捷键才会换成现在的顺序和名称。',
        close: '收起',
        shortcutsFailed: '快捷键暂不可用：',
        shortcutFast: '应用快速模型预设',
        shortcutBalanced: '应用均衡模型预设',
        shortcutDeep: '应用深入模型预设',
        inUse: '这个会话被另一个正在运行的 DSH 占用了。退出那个之后再试。',
        configure: '配置',
        done: '完成',
        model: '模型',
        effort: '推理等级',
        save: '保存',
        saved: '已保存在这台设备上。',
        shortcutHint: '按键可以在设置的「快捷键」里改。',
        summary: '保存后，快捷键按这个列表从上到下对应 Ctrl+Alt+1 到 5。Linux 网页版没有默认快捷键。',
        pageHint: '每一档选一个模型和一个推理等级，最多可以加到 5 个。保存后只记在这台设备上。',
      },
    };

    const CSS = [
      '.qmp{box-sizing:border-box;width:calc(100% - 2 * var(--dsh-composer-side-clearance));max-width:var(--dsh-composer-card-max-width);margin:0 auto;display:flex;flex-direction:column;align-items:center;gap:8px;padding:4px 0 10px;color:var(--dsw-alias-label-primary);font:inherit}',
      '.qmp-page{color:var(--dsw-alias-label-primary);font:inherit;display:flex;flex-direction:column;gap:10px}',
      '.qmp-heading{margin:0;font-size:12px;line-height:16px;color:var(--dsw-alias-label-secondary)}',
      '.qmp-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(132px,1fr));gap:8px;width:100%}',
      '.qmp-choice,.qmp-config,.qmp-save{margin:0;border:1px solid var(--dsw-alias-border-l2);border-radius:10px;background:var(--dsw-alias-bg-layer-1);color:inherit;font:inherit;cursor:pointer}',
      '.qmp-choice{box-sizing:border-box;display:flex;flex-direction:column;align-items:flex-start;gap:5px;min-width:0;min-height:54px;width:100%;padding:8px 10px;border-radius:12px;text-align:left;transition:background 140ms ease,border-color 140ms ease}',
      '.qmp-choice:hover:not(:disabled),.qmp-config:hover,.qmp-save:hover{background:var(--dsw-alias-interactive-bg-hover)}',
      '.qmp-choice:focus-visible,.qmp-config:focus-visible,.qmp-save:focus-visible,.qmp-add:focus-visible,.qmp-remove:focus-visible,.qmp-drag:focus-visible,.qmp-field select:focus-visible,.qmp-text:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}',
      '.qmp-choice.is-selected{border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 50%,var(--dsw-alias-border-l2));background:color-mix(in srgb,var(--dsw-alias-brand-primary) 8%,var(--dsw-alias-bg-layer-1))}',
      '.qmp-choice:disabled,.qmp-save:disabled,.qmp-field select:disabled{cursor:default;opacity:.55}',
      '.qmp-name{display:flex;align-items:center;gap:6px;width:100%;font-size:12px;line-height:17px;font-weight:550}',
      '.qmp-banner-label{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.qmp-card-check{margin-left:auto;color:var(--dsw-alias-brand-primary)}',
      '.qmp-meta{display:block;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:10px;line-height:14px;color:var(--dsw-alias-label-secondary)}',
      '.qmp-note,.qmp-error{margin:0;font-size:12px;line-height:16px}',
      '.qmp-note{color:var(--dsw-alias-label-tertiary)}',
      '.qmp-error{color:var(--dsw-alias-state-error-primary)}',
      '.qmp-config,.qmp-save{padding:4px 10px;font-size:12px;line-height:16px}',
      '.qmp-editor{display:flex;flex-direction:column;gap:10px;width:100%;margin-top:4px}',
      '.qmp-field{position:relative;min-width:0;margin:0;padding:28px 10px 8px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px}',
      '.qmp-field legend{position:absolute;top:8px;left:34px;right:10px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:0;font-size:12px}',
      '.qmp-field.is-removable legend{right:72px}',
      '.qmp-field.is-dragging{opacity:.72}',
      '.qmp-field.is-drop-target{border-color:var(--dsw-alias-brand-primary)}',
      '.qmp-drag{position:absolute;top:5px;left:6px;display:flex;align-items:center;justify-content:center;width:22px;height:22px;margin:0;padding:0;border:0;border-radius:6px;background:transparent;color:var(--dsw-alias-label-tertiary);cursor:grab;touch-action:none}',
      '.qmp-drag:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-hover)}',
      '.qmp-drag:active{cursor:grabbing}',
      '.qmp-remove{position:absolute;top:6px;right:8px;margin:0;padding:2px 4px;border:0;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:12px;line-height:16px;cursor:pointer}',
      '.qmp-remove:hover{color:var(--dsw-alias-state-error-primary)}',
      '.qmp-text{min-width:0;width:100%;box-sizing:border-box;font:inherit;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l2);border-radius:8px;padding:6px 8px}',
      '.qmp-add{box-sizing:border-box;width:100%;margin:0;border:1px dashed var(--dsw-alias-border-l2);border-radius:10px;background:transparent;color:inherit;font:inherit;font-size:12px;line-height:16px;padding:8px 10px;cursor:pointer}',
      '.qmp-add:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}',
      '.qmp-add:disabled{cursor:default;opacity:.55}',
      '.qmp-field label{display:flex;flex-direction:column;gap:4px;margin-top:8px;font-size:12px;color:var(--dsw-alias-label-secondary)}',
      '.qmp-field select{min-width:0;width:100%;box-sizing:border-box;font:inherit;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l2);border-radius:8px;padding:6px 8px}',
      '.qmp-actions{display:flex;justify-content:flex-end}',
      '.qmp-compact{container-type:inline-size;container-name:qmpcompact;box-sizing:border-box;display:flex;align-items:center;flex:0 1 176px;min-width:40px;max-width:176px;color:var(--dsw-alias-label-secondary);font:inherit}',
      '.qmp-menu-button{anchor-name:var(--qmp-anchor);box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:5px;min-width:0;margin:0;border-radius:999px;color:inherit;font:inherit;font-size:11px;font-weight:500;line-height:20px;white-space:nowrap;cursor:pointer;transition:background 140ms ease,color 140ms ease,border-color 140ms ease}',
      '.qmp-menu-button:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}',
      '.qmp-pill{flex:1 1 auto;gap:5px;width:100%;height:26px;padding:0 7px;border:1px solid var(--dsw-alias-border-l1);background:linear-gradient(180deg,var(--dsw-alias-bg-layer-2),var(--dsw-alias-bg-layer-1))}',
      '.qmp-pill.is-selected{border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 22%,var(--dsw-alias-border-l1))}',
      '.qmp-pill-label{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;text-align:left}',
      '.qmp-pill-effort{flex:0 1 auto;min-width:0;max-width:48px;overflow:hidden;text-overflow:ellipsis;font-size:10px;color:var(--dsw-alias-label-secondary);opacity:.75}',
      '.qmp-glyph{flex:0 0 auto;display:block}',
      '.qmp-chevron{transition:transform 140ms ease}',
      '.qmp-menu-button[aria-expanded="true"] .qmp-chevron{transform:rotate(180deg)}',
      '.qmp-has-error{color:var(--dsw-alias-state-error-primary)}',
      '.qmp-menu-button:focus-visible,.qmp-menu-item:focus-visible,.qmp-menu-action:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}',
      '.qmp-popover{box-sizing:border-box;position:fixed;position-anchor:var(--qmp-anchor);top:max(12px,var(--dsh-frame-overlay-top,12px));left:12px;right:anchor(right);bottom:calc(anchor(top) + 9px);align-self:safe end;justify-self:safe end;margin:0;z-index:1100;display:flex;flex-direction:column;width:min(440px,calc(100vw - 24px));height:fit-content;max-height:calc(100dvh - 32px);overflow:auto;padding:7px;border:1px solid var(--dsw-alias-border-l2);border-radius:16px;background:color-mix(in srgb,var(--dsw-alias-bg-overlay) 96%,transparent);backdrop-filter:blur(18px);color:var(--dsw-alias-label-primary);font:inherit;box-shadow:0 12px 38px color-mix(in srgb,var(--dsw-alias-label-primary) 13%,transparent);animation:qmp-reveal 140ms ease-out;transform-origin:bottom right}',
      '.qmp-popover:focus{outline:none}',
      '.qmp-menu-heading{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 8px 10px}',
      '.qmp-menu-heading strong{display:block;font-size:12px;line-height:18px;font-weight:600}',
      '.qmp-menu-mark{display:flex;align-items:center;justify-content:center;width:25px;height:25px;border-radius:8px;color:var(--dsw-alias-label-secondary);background:var(--dsw-alias-bg-layer-2)}',
      '.qmp-menu-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:6px;padding:0 2px}',
      '.qmp-menu-item{box-sizing:border-box;display:flex;flex-direction:column;align-items:flex-start;gap:7px;min-width:0;width:100%;margin:0;padding:10px 9px;border:1px solid var(--dsw-alias-border-l1);border-radius:11px;background:var(--dsw-alias-bg-layer-1);color:inherit;font:inherit;text-align:left;cursor:pointer;transition:background 120ms ease,border-color 120ms ease}',
      '.qmp-menu-item:hover:not(:disabled),.qmp-menu-item:focus-visible{background:var(--dsw-alias-interactive-bg-hover)}',
      '.qmp-menu-item[aria-checked="true"]{border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 23%,transparent);background:color-mix(in srgb,var(--dsw-alias-brand-primary) 8%,var(--dsw-alias-bg-overlay))}',
      '.qmp-menu-item:disabled{opacity:.45;cursor:default}',
      '.qmp-menu-icon{display:flex;align-items:center;justify-content:center;flex:0 0 22px;height:22px;border-radius:6px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary)}',
      '.qmp-menu-item[aria-checked="true"] .qmp-menu-icon{color:var(--dsw-alias-brand-primary);background:color-mix(in srgb,var(--dsw-alias-brand-primary) 10%,var(--dsw-alias-bg-layer-1))}',
      '.qmp-menu-title{display:flex;align-items:center;gap:5px;min-width:0;width:100%;font-size:11px;line-height:18px;font-weight:550}',
      '.qmp-menu-details{display:block;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-secondary);font-size:10px;line-height:16px}',
      '.qmp-menu-check{margin-left:auto;flex:0 0 12px;color:var(--dsw-alias-brand-primary)}',
      '.qmp-effort-tag{box-sizing:border-box;display:inline-block;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:1px 5px;border-radius:5px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary);font-size:9px;line-height:14px}',
      '.qmp-menu-divider{height:1px;background:var(--dsw-alias-border-l1);margin:7px 5px}',
      '.qmp-menu-action{display:flex;align-items:center;gap:9px;width:100%;box-sizing:border-box;padding:8px 10px;border:0;border-radius:10px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;line-height:18px;text-align:left;cursor:pointer}',
      '.qmp-menu-action:hover:not(:disabled),.qmp-menu-action:focus-visible{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}',
      '.qmp-menu-action:disabled{opacity:.45;cursor:default}',
      '.qmp-menu-error{padding:6px 9px;margin:2px 0;color:var(--dsw-alias-state-error-primary);font-size:11px;line-height:16px;overflow-wrap:anywhere}',
      '.qmp-spinner{animation:qmp-spin 900ms linear infinite}',
      '.qmp-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}',
      '@container qmpcompact (max-width:130px){.qmp-pill-effort{display:none}}',
      '@container qmpcompact (max-width:72px){.qmp-pill-label,.qmp-pill-effort{display:none}.qmp-pill{justify-content:center;padding-inline:4px}}',
      '@media(max-width:360px){.qmp-menu-icon{display:none}}',
      '@keyframes qmp-reveal{from{opacity:0;transform:translateY(5px) scale(.985)}to{opacity:1;transform:none}}',
      '@keyframes qmp-spin{to{transform:rotate(360deg)}}',
      '@media(prefers-reduced-motion:reduce){.qmp-popover,.qmp-spinner{animation:none}.qmp-choice,.qmp-menu-button,.qmp-chevron,.qmp-menu-item{transition:none}}',
    ].join('');

    const listeners = new Set();
    const MAX_PRESETS = 5;
    const PRESET_CODES = ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5'];
    let loaded = false;
    let presets = DEFAULTS.map(item => ({ ...item }));

    function isDefaultPreset(id) {
      return DEFAULTS.some(item => item.id === id);
    }

    function readPreset(raw) {
      if (!raw || typeof raw.id !== 'string' || !raw.id) return null;
      if (typeof raw.model !== 'string' || !raw.model || typeof raw.effort !== 'string') return null;
      const base = DEFAULTS.find(item => item.id === raw.id);
      const name = typeof raw.name === 'string' ? raw.name.trim().slice(0, 32) : '';
      return {
        id: raw.id,
        model: raw.model,
        effort: raw.effort,
        ...(typeof raw.provider === 'string' && raw.provider ? { provider: raw.provider } : {}),
        label: base ? base.label : 'custom',
        ...(name ? { name } : {}),
        code: typeof raw.code === 'string' ? raw.code : '',
      };
    }

    function normalizePresets(list) {
      const seen = new Set();
      const ordered = [];
      for (const raw of Array.isArray(list) ? list : []) {
        const item = readPreset(raw);
        if (!item || seen.has(item.id)) continue;
        seen.add(item.id);
        ordered.push(item);
      }
      for (let defIndex = 0; defIndex < DEFAULTS.length; defIndex += 1) {
        const item = DEFAULTS[defIndex];
        if (seen.has(item.id)) continue;
        let at = ordered.length;
        for (let nextIndex = defIndex + 1; nextIndex < DEFAULTS.length; nextIndex += 1) {
          const next = ordered.findIndex(entry => entry.id === DEFAULTS[nextIndex].id);
          if (next >= 0) {
            at = next;
            break;
          }
        }
        ordered.splice(at, 0, { ...item });
        seen.add(item.id);
      }
      while (ordered.length > MAX_PRESETS) {
        let drop = -1;
        for (let index = ordered.length - 1; index >= 0; index -= 1) {
          if (!isDefaultPreset(ordered[index].id)) {
            drop = index;
            break;
          }
        }
        if (drop < 0) break;
        ordered.splice(drop, 1);
      }
      return ordered.slice(0, MAX_PRESETS).map((item, index) => ({ ...item, code: PRESET_CODES[index] }));
    }

    function reorderPresets(list, id, toIndex) {
      const current = normalizePresets(list);
      const from = current.findIndex(item => item.id === id);
      if (from < 0 || !Number.isInteger(toIndex) || toIndex < 0 || toIndex >= current.length || from === toIndex) return current;
      const next = current.slice();
      const [item] = next.splice(from, 1);
      next.splice(toIndex, 0, item);
      return normalizePresets(next);
    }

    function loadPresets() {
      try {
        const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
        if (raw && raw.v === 2) return normalizePresets(raw.items);
        if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
          return normalizePresets(DEFAULTS.map(item => {
            const saved = raw[item.id];
            if (!saved || typeof saved.model !== 'string' || typeof saved.effort !== 'string') return { ...item };
            return {
              ...item,
              model: saved.model,
              effort: saved.effort,
              ...(typeof saved.provider === 'string' && saved.provider ? { provider: saved.provider } : {}),
            };
          }));
        }
      } catch {
        // Keep the three built-in presets when stored data cannot be read.
      }
      return DEFAULTS.map(item => ({ ...item }));
    }

    function getPresets() {
      return presets;
    }

    function subscribePresets(callback) {
      listeners.add(callback);
      return () => listeners.delete(callback);
    }

    function savePresets(next) {
      const items = normalizePresets(next).map(item => ({ ...item }));
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        v: 2,
        items: items.map(item => ({
          id: item.id,
          model: item.model,
          effort: item.effort,
          ...(item.provider ? { provider: item.provider } : {}),
          label: item.label,
          ...(item.name ? { name: item.name } : {}),
          code: item.code,
        })),
      }));
      loaded = true;
      presets = items;
      for (const callback of listeners) callback();
    }

    function withAddedPreset(list) {
      const current = normalizePresets(list);
      if (current.length >= MAX_PRESETS) return current;
      const seed = current[current.length - 1] || DEFAULTS[0];
      const used = new Set(current.map(item => item.id));
      let id = '';
      for (let n = 1; n < 100; n += 1) {
        const candidate = 'extra-' + n;
        if (!used.has(candidate)) {
          id = candidate;
          break;
        }
      }
      if (!id) return current;
      return normalizePresets([...current, {
        id,
        model: seed.model,
        effort: seed.effort,
        ...(seed.provider ? { provider: seed.provider } : {}),
        label: 'custom',
        code: '',
      }]);
    }

    function withoutPreset(list, id) {
      if (isDefaultPreset(id)) return normalizePresets(list);
      return normalizePresets((Array.isArray(list) ? list : []).filter(item => !item || item.id !== id));
    }

    function presetTitle(preset, index, translate) {
      const name = typeof preset.name === 'string' ? preset.name.trim() : '';
      if (name) return name;
      if (preset.label && preset.label !== 'custom') return translate(preset.label);
      return translate('extraPreset').replace('{n}', String(index + 1));
    }

    function localeIdOf(locale) {
      return locale.getSnapshot().active;
    }

    function createStore(initial) {
      let snapshot = initial;
      const subscribers = new Set();
      return {
        getSnapshot: () => snapshot,
        subscribe(callback) {
          subscribers.add(callback);
          return () => subscribers.delete(callback);
        },
        set(next) {
          snapshot = next;
          for (const callback of subscribers) callback();
        },
      };
    }

    const editorDraft = createStore(null);

    function preferGroup(groups, preset) {
      const ranked = (preset.provider ? groups.filter(group => group.id === preset.provider) : groups).slice().sort((a, b) => {
        const rank = id => (id === 'deepseek-account' ? 0 : id === 'deepseek' ? 1 : 9);
        return rank(a.id) - rank(b.id);
      });
      for (const group of ranked) {
        const model = (group.models || []).find(item => item.id === preset.model);
        if (model) return { provider: group.id, model };
      }
      return null;
    }

    function effortOptions(model) {
      return model.reasoning?.efforts || [];
    }

    function choiceOf(groups, preset) {
      const resolved = preferGroup(groups, preset);
      if (!resolved) return null;
      const levels = effortOptions(resolved.model);
      if (levels.length ? !levels.some(level => level.id === preset.effort) : Boolean(preset.effort)) return null;
      return {
        provider: resolved.provider,
        model: preset.model,
        ...(preset.effort ? { reasoningEffort: preset.effort } : {}),
      };
    }

    function sameChoice(selection, preset, resolved) {
      if (!selection || !resolved) return false;
      if (selection.provider !== resolved.provider || selection.model !== preset.model) return false;
      const effort = selection.reasoningEffort || resolved.model.reasoning?.defaultEffort;
      return (effort || '') === preset.effort;
    }

    function optionValue(provider, model) {
      return JSON.stringify([provider, model]);
    }

    function shortcutDefaults(code) {
      const binding = { code, modifiers: ['primary', 'alt'] };
      return {
        'desktop:windows': binding,
        'desktop:macos': binding,
        'desktop:linux': binding,
        'web:windows': binding,
        'web:macos': binding,
      };
    }

    function groupsFromCatalog(result) {
      if (!result?.ok || !Array.isArray(result.value?.groups)) {
        throw new Error(result?.error?.message || 'Invalid model catalog response');
      }
      return result.value.groups;
    }

    function createSelectionRunner(t) {
      const feedback = createStore({ sessionId: null, error: null });
      let generation = 0;
      let active = true;
      return {
        feedback,
        reset() {
          generation++;
          feedback.set({ sessionId: null, error: null });
        },
        dispose() {
          active = false;
          generation++;
        },
        async run(sessionId, directory, preset, callerActive = () => true) {
          if (!active || !callerActive()) return false;
          const request = ++generation;
          const current = () => active && callerActive() && request === generation;
          feedback.set({ sessionId, error: null, preset });
          try {
            const snapshot = await directory.load();
            if (!current()) return false;
            const selection = choiceOf(snapshot.groups, preset);
            if (!selection) throw new Error(t('unavailable'));
            const result = await directory.select(selection);
            if (!current()) return false;
            if (!result.ok) {
              throw new Error(result.error.code === 'session/writer-held'
                ? t('inUse') : result.error.message || t('failed'));
            }
            feedback.set({ sessionId, error: null, preset });
            return true;
          } catch (error) {
            if (current()) feedback.set({ sessionId, preset, error: error instanceof Error ? error.message : String(error) });
            return false;
          }
        },
      };
    }

    function presetSurface(blank) {
      return blank === true ? 'cards' : blank === false ? 'compact' : null;
    }

    function nextEnabledIndex(enabled, current, key) {
      const available = enabled.flatMap((value, index) => value ? [index] : []);
      if (!available.length) return -1;
      if (key === 'Home') return available[0];
      if (key === 'End') return available[available.length - 1];
      const position = available.indexOf(current);
      if (position < 0) return key === 'ArrowUp' || key === 'ArrowLeft' ? available[available.length - 1] : available[0];
      return available[(position + (key === 'ArrowUp' || key === 'ArrowLeft' ? -1 : 1) + available.length) % available.length];
    }

    function selectedPresetIndex(matched) {
      return matched.indexOf(true);
    }

    function currentChoiceView(groups, current, fallback) {
      const model = groups.find(group => group.id === current?.provider)?.models.find(item => item.id === current?.model);
      const effortId = current?.reasoningEffort ?? model?.reasoning?.defaultEffort;
      return {
        modelName: model?.name || current?.model || fallback,
        effortName: effortOptions(model || {}).find(effort => effort.id === effortId)?.name || effortId || '',
      };
    }

    function Picker(props) {
      const sessionId = props.sessionId;
      React.useSyncExternalStore(
        callback => props.locale.subscribe(callback),
        () => localeIdOf(props.locale),
      );
      const chosen = React.useSyncExternalStore(subscribePresets, getPresets);
      const retainedDraft = React.useSyncExternalStore(editorDraft.subscribe, editorDraft.getSnapshot);
      const draftDirty = retainedDraft !== null && JSON.stringify(retainedDraft) !== JSON.stringify(chosen);
      const shortcutState = React.useSyncExternalStore(props.shortcutState.subscribe, props.shortcutState.getSnapshot);
      const feedback = React.useSyncExternalStore(props.actions.feedback.subscribe, props.actions.feedback.getSnapshot);
      const navigation = React.useSyncExternalStore(props.navigationState.subscribe, props.navigationState.getSnapshot);
      const shortcuts = shortcutState.service;
      const keys = React.useSyncExternalStore(
        callback => shortcuts ? shortcuts.catalog.subscribe(callback) : () => {},
        () => shortcuts ? shortcuts.catalog.getSnapshot() : EMPTY_KEYS,
      );
      // The resolver owns caching by Session binding. Do not cache an early
      // missing binding or retain a directory from a replaced generation.
      let directory = null;
      try {
        directory = props.directories.directoryFor(sessionId);
      } catch {
        // Keep the configuration affordance visible while the Session opens.
      }
      const subscribe = React.useCallback(callback => {
        if (!directory) return () => {};
        return directory.store.subscribe(callback);
      }, [directory]);
      const getSnapshot = React.useCallback(
        () => (directory ? directory.store.getSnapshot() : null),
        [directory],
      );
      const snapshot = React.useSyncExternalStore(subscribe, getSnapshot);
      const [error, setError] = React.useState(null);
      const [open, setOpen] = React.useState(false);
      const editorId = React.useId();
      const directoryLifetime = React.useRef(null);

      React.useEffect(() => {
        if (snapshot?.status === 'ready' && !snapshot.error) setError(null);
      }, [directory, snapshot?.status, snapshot?.current, snapshot?.error]);

      React.useEffect(() => {
        if (!directory) return undefined;
        setError(null);
        let gone = false;
        const lifetime = { directory, active: true };
        directoryLifetime.current = lifetime;
        directory.load().catch(reason => {
          if (!gone && directory.store.getSnapshot().status !== 'ready') {
            setError(reason instanceof Error ? reason.message : String(reason));
          }
        });
        return () => {
          gone = true;
          lifetime.active = false;
        };
      }, [directory]);

      const groups = (snapshot && snapshot.groups) || [];
      const status = snapshot ? snapshot.status : 'idle';
      const loading = !snapshot || status === 'idle' || status === 'loading';
      const selecting = status === 'selecting';
      const current = snapshot && (snapshot.pending || snapshot.current);
      const label = props.t;

      function choose(preset, resolved) {
        if (!directory || !resolved || selecting) return Promise.resolve();
        setError(null);
        return props.actions.run(sessionId, directory, preset);
      }

      const operationError = feedback.sessionId === sessionId ? feedback.error : null;
      const visibleError = operationError || error || snapshot?.error;

      const selectedIndex = loading ? -1 : selectedPresetIndex(chosen.map(preset => {
        const resolved = preferGroup(groups, preset);
        return sameChoice(current, preset, resolved);
      }));
      const buttons = props.compact ? null : chosen.map((preset, index) => {
        const resolved = loading ? null : preferGroup(groups, preset);
        const effort = resolved && (resolved.model.reasoning?.efforts || []).find(item => item.id === preset.effort);
        const ready = Boolean(choiceOf(groups, preset)) && !loading;
        const pressed = index === selectedIndex;
        const modelName = resolved ? resolved.model.name : preset.model;
        const effortName = effort ? effort.name : preset.effort || label('defaultEffort');
        const combo = (keys.find(row => row.id === 'quick-model.' + preset.id) || {}).keys;
        const comboText = combo && combo.length ? combo.join('') : '';
        const meta = loading
          ? label('loading')
          : (ready ? modelName + ' · ' + effortName : label('unavailable'));
        return h('button', {
          key: preset.id,
          type: 'button',
          className: (props.compact ? 'qmp-mini-choice' : 'qmp-choice') + (pressed ? ' is-selected' : ''),
          'aria-pressed': pressed ? 'true' : 'false',
          'aria-keyshortcuts': (keys.find(row => row.id === 'quick-model.' + preset.id) || {}).aria,
          disabled: !ready || selecting,
          title: meta + (comboText ? ' · ' + comboText : ''),
          onClick: () => {
            choose(preset, ready ? resolved : null).catch(reason => {
              setError(reason instanceof Error ? reason.message : String(reason));
            });
          },
        }, h('span', { className: 'qmp-name' }, h(Glyph, { name: preset.id, size: 13 }),
          h('span', { className: 'qmp-banner-label' }, presetTitle(preset, index, label)),
          pressed ? h(Glyph, { name: 'check', size: 13, className: 'qmp-card-check' }) : null),
        h('span', { className: 'qmp-meta' }, meta));
      });

      function retryFailed() {
        if (!directory) return;
        setError(null);
        if (operationError && feedback.preset) {
          const preset = chosen.find(item => item.id === feedback.preset.id) || feedback.preset;
          void props.actions.run(sessionId, directory, preset);
        } else {
          const lifetime = directoryLifetime.current;
          void directory.load().catch(reason => {
            if (lifetime?.active && lifetime.directory === directory && directory.store.getSnapshot().status !== 'ready') {
              setError(reason instanceof Error ? reason.message : String(reason));
            }
          });
        }
      }

      if (props.compact) {
        return h(CompactPicker, {
          ...props, chosen, groups, keys, current, loading, selecting, navigation,
          error: visibleError || shortcutState.error,
          canRetry: Boolean(visibleError && directory),
          retryLabel: label(operationError ? 'retrySelection' : 'reloadModels'),
          onRetry: retryFailed, onChoose: choose,
        });
      }

      return h('div', { className: 'qmp', role: 'group', 'aria-label': label('title') },
        h('style', null, CSS),
        h('div', { className: 'qmp-heading' }, label('title')),
        h('div', { className: 'qmp-row' }, buttons),
        h('button', {
          type: 'button',
          className: 'qmp-config',
          'aria-expanded': open,
          'aria-controls': editorId,
          onClick: () => setOpen(value => !value),
        }, !open ? label('configure') : draftDirty ? label('close') : label('done')),
        !open && draftDirty ? h('p', { className: 'qmp-note', role: 'status' }, label('unsavedHint')) : null,
        open ? h('div', { id: editorId, className: 'qmp-editor' }, h(ConfigEditor, {
          locale: props.locale,
          remote: props.remote,
          t: props.t,
          shortcutState: props.shortcutState,
          catalogVersion: props.catalogVersion,
        })) : null,
        directory ? null : h('p', { className: 'qmp-note' }, label('missing')),
        visibleError ? h('p', { className: 'qmp-error', role: 'alert' }, visibleError) : null,
        directory && (operationError || error || snapshot?.status === 'error') ? h('button', {
          type: 'button', className: 'qmp-config', onClick: retryFailed,
        }, label(operationError ? 'retrySelection' : 'reloadModels')) : null,
        shortcutState.error ? h('p', { className: 'qmp-error', role: 'alert' }, label('shortcutsFailed') + shortcutState.error) : null,
      );
    }

    function Glyph({ name, size = 14, className = '' }) {
      const paths = {
        fast: 'M13 2 4 14h7l-1 8 10-13h-7l1-7Z',
        balanced: 'M4 7h16M4 17h16M8 4v6m8 4v6',
        deep: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 4v2',
        presets: 'M4 5h16M4 12h16M4 19h16M8 3v4m8 3v4m-6 3v4',
        chevron: 'm6 9 6 6 6-6',
        check: 'm5 12 4 4L19 6',
        grip: 'M8 7h8M8 12h8M8 17h8',
        settings: 'M4 7h16M4 17h16M8 4v6m8 4v6',
        retry: 'M20 7v5h-5M4.8 8a8 8 0 0 1 13-3L20 8M4 17a8 8 0 0 0 13 3',
        spinner: 'M12 3a9 9 0 1 1-9 9',
      };
      return h('svg', {
        width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
        strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round',
        className: 'qmp-glyph ' + className, 'aria-hidden': true, focusable: 'false',
      }, h('path', { d: paths[name] || paths.presets }));
    }

    function CompactPicker(props) {
      const Portal = props.useDocumentPortal();
      const [expanded, setExpanded] = React.useState(false);
      const rootRef = React.useRef(null);
      const triggerRef = React.useRef(null);
      const menuRef = React.useRef(null);
      const focusIntent = React.useRef('selected');
      const id = React.useId();
      const menuId = id + '-presets';
      const anchorStyle = { '--qmp-anchor': '--qmp-' + id.replace(/[^a-zA-Z0-9_-]/g, '') };
      const t = props.t;
      const selectedIndex = selectedPresetIndex(props.chosen.map(preset => {
        const resolved = preferGroup(props.groups, preset);
        return sameChoice(props.current, preset, resolved);
      }));
      const items = props.chosen.map((preset, index) => {
        const resolved = preferGroup(props.groups, preset);
        const effort = resolved && effortOptions(resolved.model).find(level => level.id === preset.effort);
        const shortcut = props.keys.find(row => row.id === 'quick-model.' + preset.id);
        const modelName = resolved?.model.name || preset.model;
        const effortName = effort?.name || preset.effort || t('defaultEffort');
        const ready = !props.loading && Boolean(choiceOf(props.groups, preset));
        return {
          preset, resolved, ready,
          selected: index === selectedIndex,
          label: presetTitle(preset, index, t),
          detail: props.loading ? t('loading') : modelName + ' · ' + (ready ? effortName : t('unavailable')),
          modelName, effortName,
          shortcut: shortcut?.keys.join('') || '', aria: shortcut?.aria,
        };
      });
      const selected = items.find(item => item.selected);
      const currentView = currentChoiceView(props.groups, props.current, t('compactTitle'));
      const displayedModel = currentView.modelName;
      const displayedEffort = currentView.effortName;

      const closeMenu = React.useCallback(restoreFocus => {
        setExpanded(false);
        if (restoreFocus) {
          if (triggerRef.current?.isConnected) triggerRef.current.focus({ preventScroll: true });
        }
      }, []);

      React.useLayoutEffect(() => {
        if (!expanded || !menuRef.current) return;
        const menu = menuRef.current;
        const available = [...menu.querySelectorAll('[role="menuitemradio"], [role="menuitem"]')].filter(node => !node.disabled);
        const checked = available.find(node => node.getAttribute('aria-checked') === 'true');
        const target = focusIntent.current === 'last' ? available[available.length - 1]
          : focusIntent.current === 'first' ? available[0] : checked || available[0];
        (target || menu).focus({ preventScroll: true });
      }, [expanded]);

      React.useEffect(() => {
        if (!expanded) return undefined;
        const doc = rootRef.current?.ownerDocument;
        if (!doc) return undefined;
        const outside = event => {
          if (rootRef.current?.contains(event.target) || menuRef.current?.contains(event.target)) return;
          closeMenu(false);
        };
        const blur = () => closeMenu(false);
        doc.addEventListener('pointerdown', outside, true);
        doc.addEventListener('focusin', outside);
        doc.defaultView?.addEventListener('blur', blur);
        return () => {
          doc.removeEventListener('pointerdown', outside, true);
          doc.removeEventListener('focusin', outside);
          doc.defaultView?.removeEventListener('blur', blur);
        };
      }, [expanded, closeMenu]);

      function openMenu(intent = 'selected') {
        focusIntent.current = intent;
        setExpanded(true);
      }

      function triggerKeyDown(event) {
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
          event.preventDefault();
          event.stopPropagation();
          openMenu(event.key === 'ArrowUp' ? 'last' : 'first');
        } else if (event.key === 'Escape' && expanded) {
          event.preventDefault();
          event.stopPropagation();
          closeMenu(true);
        }
      }

      function menuKeyDown(event) {
        if (event.key === 'Escape') {
          event.preventDefault();
          event.stopPropagation();
          closeMenu(true);
        } else if (event.key === 'Tab') {
          // Restore the trigger before the browser's normal Tab navigation.
          closeMenu(true);
        } else if (['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
          event.preventDefault();
          event.stopPropagation();
          const nodes = [...menuRef.current.querySelectorAll('[role="menuitemradio"], [role="menuitem"]')];
          const active = menuRef.current.ownerDocument.activeElement;
          const index = nextEnabledIndex(nodes.map(node => !node.disabled), nodes.indexOf(active), event.key);
          nodes[index]?.focus({ preventScroll: true });
        }
      }

      function apply(item) {
        if (!item.ready || props.selecting) return;
        closeMenu(true);
        void props.onChoose(item.preset, item.resolved);
      }

      const triggerProps = {
        type: 'button', style: anchorStyle, 'aria-haspopup': 'menu', 'aria-expanded': expanded,
        'aria-controls': expanded ? menuId : undefined, 'aria-busy': props.selecting,
        onKeyDown: triggerKeyDown, onClick: () => expanded ? closeMenu(true) : openMenu(),
      };
      return h('div', { ref: rootRef, className: 'qmp-compact', role: 'group', 'aria-label': t('title') },
        h('style', null, CSS),
        h('button', {
          ...triggerProps, ref: triggerRef,
          className: 'qmp-menu-button qmp-pill' + (selected ? ' is-selected' : '') + (props.error ? ' qmp-has-error' : ''),
          title: props.error || [selected?.label, displayedModel, displayedEffort].filter(Boolean).join(' · '),
          'aria-label': t('menuTitle') + ' · ' + displayedModel + (displayedEffort ? ' · ' + displayedEffort : ''),
        }, h(Glyph, { name: selected?.preset.id || 'presets', size: 13 }),
        h('span', { className: 'qmp-pill-label' }, displayedModel),
        displayedEffort ? h('span', { className: 'qmp-pill-effort' }, displayedEffort) : null,
        h(Glyph, { name: props.selecting ? 'spinner' : 'chevron', size: 11, className: props.selecting ? 'qmp-spinner' : 'qmp-chevron' })),
        expanded ? h(Portal, null, h('div', {
          ref: menuRef, id: menuId, className: 'qmp-popover', style: anchorStyle,
          role: 'menu', tabIndex: -1, 'aria-label': t('menuTitle'), 'aria-busy': props.loading || props.selecting,
          onKeyDown: menuKeyDown,
        },
        h('div', { className: 'qmp-menu-heading', role: 'presentation' },
          h('strong', null, t('menuTitle')),
          h('span', { className: 'qmp-menu-mark' }, h(Glyph, { name: 'presets' }))),
        h('div', { className: 'qmp-menu-grid', role: 'group', 'aria-label': t('title') }, items.map(item => h('button', {
          key: item.preset.id, type: 'button', role: 'menuitemradio', tabIndex: -1,
          className: 'qmp-menu-item', 'aria-checked': item.selected, 'aria-keyshortcuts': item.aria,
          title: item.detail + (item.shortcut ? ' · ' + item.shortcut : ''), disabled: !item.ready || props.selecting, onClick: () => apply(item),
        }, h('span', { className: 'qmp-menu-title' },
          h('span', { className: 'qmp-menu-icon' }, h(Glyph, { name: item.preset.id, size: 13 })),
          h('span', { className: 'qmp-banner-label' }, item.label),
          h('span', { className: 'qmp-menu-check' }, item.selected ? h(Glyph, { name: 'check', size: 12 }) : null)),
        h('span', { className: 'qmp-menu-details' }, props.loading ? t('loading') : item.modelName),
        h('span', { className: 'qmp-effort-tag' }, item.ready ? item.effortName : t('unavailable'))))),
        props.error ? h('p', { className: 'qmp-menu-error', role: 'alert' }, props.error) : null,
        props.canRetry ? h('button', {
          type: 'button', role: 'menuitem', tabIndex: -1, className: 'qmp-menu-action',
          disabled: props.loading || props.selecting, onClick: () => { closeMenu(true); props.onRetry(); },
        }, h(Glyph, { name: 'retry' }), props.retryLabel) : null,
        h('div', { className: 'qmp-menu-divider', role: 'separator' }),
        h('button', {
          type: 'button', role: 'menuitem', tabIndex: -1, className: 'qmp-menu-action', disabled: !props.navigation,
          onClick: () => { closeMenu(false); props.navigation?.openBundle('@local/quick-model'); },
        }, h(Glyph, { name: 'settings' }), t('manage')),
        )) : null,
        props.error && !expanded ? h('span', { className: 'qmp-sr', role: 'alert' }, props.error) : null,
      );
    }

    function PresetEntry(props) {
      const blank = props.useSession(session => session.blank);
      if (presetSurface(blank) !== (props.compact ? 'compact' : 'cards')) return null;
      return h(Picker, props);
    }

    function ConfigEditor(props) {
      React.useSyncExternalStore(
        callback => props.locale.subscribe(callback),
        () => localeIdOf(props.locale),
      );
      const chosen = React.useSyncExternalStore(subscribePresets, getPresets);
      const retainedDraft = React.useSyncExternalStore(editorDraft.subscribe, editorDraft.getSnapshot);
      const draft = retainedDraft || chosen;
      const shortcutState = React.useSyncExternalStore(props.shortcutState.subscribe, props.shortcutState.getSnapshot);
      const catalogVersion = React.useSyncExternalStore(props.catalogVersion.subscribe, props.catalogVersion.getSnapshot);
      const [groups, setGroups] = React.useState(null);
      const [note, setNote] = React.useState(null);
      const [error, setError] = React.useState(null);
      const [saveError, setSaveError] = React.useState(null);
      const [retry, setRetry] = React.useState(0);
      const [refreshing, setRefreshing] = React.useState(true);
      const [draggingId, setDraggingId] = React.useState(null);
      const dragRef = React.useRef(null);
      const label = props.t;
      const chosenRef = React.useRef(chosen);

      function setDraft(next) {
        const base = editorDraft.getSnapshot() || chosen;
        editorDraft.set(typeof next === 'function' ? next(base) : next);
      }

      React.useEffect(() => {
        if (chosenRef.current === chosen) return;
        chosenRef.current = chosen;
        editorDraft.set(null);
      }, [chosen]);

      React.useEffect(() => {
        let gone = false;
        setRefreshing(true);
        setError(null);
        props.remote.models.catalog().then(result => {
          const next = groupsFromCatalog(result);
          if (!gone) {
            setGroups(next);
            setRefreshing(false);
          }
        }).catch(reason => {
          if (!gone) {
            setGroups(current => current || []);
            setRefreshing(false);
            setError(label('catalogFailed') + ' ' + (reason instanceof Error ? reason.message : String(reason)));
          }
        });
        return () => { gone = true; };
      }, [props.remote, retry, catalogVersion, label]);

      function insertionIndex(root, dragId, clientY) {
        const rows = [...root.querySelectorAll('[data-preset-id]')];
        let to = 0;
        for (const row of rows) {
          if (row.getAttribute('data-preset-id') === dragId) continue;
          const rect = row.getBoundingClientRect();
          if (clientY > rect.top + rect.height / 2) to += 1;
        }
        return to;
      }

      function beginDrag(event, presetId) {
        if (event.pointerType === 'mouse' && event.button !== 0) return;
        const root = event.currentTarget.closest('.qmp-editor');
        if (!root) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        dragRef.current = {
          id: presetId,
          pointerId: event.pointerId,
          index: insertionIndex(root, presetId, event.clientY),
          startIds: draft.map(item => item.id),
        };
        setDraggingId(presetId);
      }

      function trackDrag(event) {
        const drag = dragRef.current;
        if (!drag || event.pointerId !== drag.pointerId) return;
        const root = event.currentTarget.closest('.qmp-editor');
        if (!root) return;
        const to = insertionIndex(root, drag.id, event.clientY);
        if (to === drag.index) return;
        drag.index = to;
        setNote(null);
        setSaveError(null);
        setDraft(current => reorderPresets(current, drag.id, to));
      }

      function finishDrag(event, commit) {
        const drag = dragRef.current;
        if (!drag || event.pointerId !== drag.pointerId) return;
        dragRef.current = null;
        setDraggingId(null);
        if (commit || !drag.startIds) return;
        setDraft(current => {
          const byId = new Map(current.map(item => [item.id, item]));
          const restored = drag.startIds.map(id => byId.get(id)).filter(Boolean);
          return restored.length === current.length ? normalizePresets(restored) : current;
        });
      }

      function movePreset(presetId, direction) {
        setNote(null);
        setSaveError(null);
        setDraft(current => {
          const from = current.findIndex(item => item.id === presetId);
          return reorderPresets(current, presetId, from + direction);
        });
      }

      function update(id, patch) {
        setNote(null);
        setSaveError(null);
        setDraft(current => current.map(item => (item.id === id ? { ...item, ...patch } : item)));
      }

      function optionsFor() {
        const rows = [];
        for (const group of groups || []) {
          for (const model of group.models || []) {
            rows.push({ provider: group.id, providerName: group.name, model });
          }
        }
        return rows;
      }

      function effortsFor(preset) {
        const rows = optionsFor();
        const match = rows.find(row => row.provider === preset.provider && row.model.id === preset.model);
        return (match && match.model.reasoning && match.model.reasoning.efforts) || [];
      }

      const ready = !refreshing && !error && groups !== null && draft.every(preset => choiceOf(groups, preset));
      const dirty = JSON.stringify(draft) !== JSON.stringify(chosen);
      return h('div', { className: 'qmp-editor' },
        h('p', { className: 'qmp-note' }, label('pageHint')),
        h('p', { className: 'qmp-note' }, label('summary')),
        h('p', { className: 'qmp-note' }, label('keptDefaults')),
        refreshing && groups !== null ? h('p', { className: 'qmp-note', role: 'status' }, label('refreshing')) : null,
        error ? h('p', { className: 'qmp-error', role: 'alert' }, error) : null,
        saveError ? h('p', { className: 'qmp-error', role: 'alert' }, saveError) : null,
        groups !== null && !groups.some(group => group.models?.length) && !error
          ? h('p', { className: 'qmp-note' }, label('noModels')) : null,
        groups !== null && (!groups.some(group => group.models?.length) || error) ? h('button', {
          type: 'button', className: 'qmp-config', disabled: refreshing, onClick: () => setRetry(value => value + 1),
        }, label('retry')) : null,
        (groups === null ? [h('p', { key: 'loading', className: 'qmp-note' }, label('loading'))] : draft.map((preset, index) => {
          const rows = optionsFor();
          const shownProvider = preset.provider || preferGroup(groups || [], preset)?.provider || '';
          const efforts = effortsFor({ ...preset, provider: shownProvider });
          const modelPresent = rows.some(row => row.provider === shownProvider && row.model.id === preset.model);
          const effortPresent = efforts.length ? efforts.some(level => level.id === preset.effort) : preset.effort === '';
          const title = presetTitle(preset, index, label);
          const removable = !isDefaultPreset(preset.id);
          const namePlaceholder = isDefaultPreset(preset.id)
            ? label(preset.label)
            : label('extraPreset').replace('{n}', String(index + 1));
          return h('fieldset', {
            key: preset.id,
            className: 'qmp-field' + (removable ? ' is-removable' : '') + (draggingId === preset.id ? ' is-dragging' : ''),
            'data-preset-id': preset.id,
          },
            h('button', {
              type: 'button',
              className: 'qmp-drag',
              'aria-label': label('reorder') + ' ' + title,
              title: label('reorderHint'),
              onPointerDown: event => beginDrag(event, preset.id),
              onPointerMove: trackDrag,
              onPointerUp: event => finishDrag(event, true),
              onPointerCancel: event => finishDrag(event, false),
              onKeyDown: event => {
                if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
                event.preventDefault();
                movePreset(preset.id, event.key === 'ArrowUp' ? -1 : 1);
              },
            }, h(Glyph, { name: 'grip', size: 14 })),
            h('legend', null, title),
            removable ? h('button', {
              type: 'button',
              className: 'qmp-remove',
              'aria-label': label('removePreset') + ' ' + title,
              onClick: () => {
                setNote(null);
                setSaveError(null);
                setDraft(current => withoutPreset(current, preset.id));
              },
            }, label('removePreset')) : null,
            h('label', null, label('presetName'), h('input', {
              className: 'qmp-text',
              type: 'text',
              maxLength: 32,
              value: preset.name || '',
              placeholder: namePlaceholder,
              onChange: event => update(preset.id, { name: event.target.value }),
            })),
            h('label', null, label('model'), h('select', {
              disabled: !rows.length,
              value: optionValue(shownProvider, preset.model),
              onChange: event => {
                let parsed;
                try {
                  parsed = JSON.parse(event.target.value);
                } catch {
                  return;
                }
                if (!Array.isArray(parsed) || parsed.length < 2) return;
                const next = { provider: parsed[0], model: parsed[1] };
                const model = rows.find(row => row.provider === next.provider && row.model.id === next.model);
                const levels = (model && model.model.reasoning && model.model.reasoning.efforts) || [];
                const still = levels.some(level => level.id === preset.effort);
                update(preset.id, {
                  ...next,
                  ...(still ? {} : { effort: levels.find(level => level.id === model?.model.reasoning?.defaultEffort)?.id || levels[0]?.id || '' }),
                });
              },
            }, !modelPresent ? h('option', { value: optionValue(preset.provider || '', preset.model), disabled: true }, preset.model + ' · ' + label('unavailable')) : null,
            rows.map(row => h('option', {
              key: row.provider + '/' + row.model.id,
              value: optionValue(row.provider, row.model.id),
            }, row.model.name + ' · ' + (row.providerName || row.provider))))),
            h('label', null, label('effort'), h('select', {
              disabled: !modelPresent || !efforts.length,
              value: preset.effort,
              onChange: event => update(preset.id, {
                effort: event.target.value,
                ...(preset.provider || !shownProvider ? {} : { provider: shownProvider }),
              }),
            }, !effortPresent ? h('option', { value: preset.effort, disabled: true }, preset.effort + ' · ' + label('unavailable')) : null,
            !efforts.length && !preset.effort ? h('option', { value: '' }, label('defaultEffort')) : null,
            efforts.map(level => h('option', { key: level.id, value: level.id }, level.name || level.id)))),
          );
        })),
        h('button', {
          type: 'button',
          className: 'qmp-add',
          disabled: draft.length >= MAX_PRESETS,
          onClick: () => {
            setNote(null);
            setSaveError(null);
            setDraft(current => withAddedPreset(current));
          },
        }, label('addPreset')),
        draft.length >= MAX_PRESETS ? h('p', { className: 'qmp-note' }, label('maxPresets')) : null,
        h('div', { className: 'qmp-actions' },
          h('button', {
            type: 'button',
            className: 'qmp-save',
            disabled: !ready || !dirty,
            onClick: () => {
              try {
                savePresets(draft.map(item => ({ ...item })));
                setNote(label('saved'));
                setSaveError(null);
              } catch (reason) {
                setSaveError(label('saveFailed') + ' ' + (reason instanceof Error ? reason.message : String(reason)));
              }
            },
          }, label('save'))),
        note ? h('p', { className: 'qmp-note', role: 'status' }, note) : null,
        dirty && !note ? h('p', { className: 'qmp-note', role: 'status' }, label('unsavedHint')) : null,
        shortcutState.error ? h('p', { className: 'qmp-error', role: 'alert' }, label('shortcutsFailed') + shortcutState.error) : null,
        h('p', { className: 'qmp-note' }, label('shortcutHint')),
      );
    }

    function PluginConfig(props) {
      React.useSyncExternalStore(
        callback => props.locale.subscribe(callback),
        () => localeIdOf(props.locale),
      );
      if (props.view === 'summary') return h('span', null, props.t('summary'));
      return h('div', { className: 'qmp-page' },
        h('style', null, CSS),
        h(ConfigEditor, props),
      );
    }

    function registerShortcuts(ctx, state, t, actions) {
      return ctx.effect(() => {
        const shortcuts = ctx.shortcuts;
        const offs = [];
        let active = true;
        let restore = [];

        function bind(list) {
          const created = [];
          try {
            for (let index = 0; index < list.length; index += 1) {
              const preset = list[index];
              const name = typeof preset.name === 'string' ? preset.name.trim() : '';
              const custom = !isDefaultPreset(preset.id);
              const positionLabel = t('shortcutExtra').replace('{n}', String(index + 1));
              const builtinAlias = preset.id === 'fast' ? 'Fast model' : preset.id === 'balanced' ? 'Balanced model' : preset.id === 'deep' ? 'Deep model' : '';
              created.push(shortcuts.register({
                id: 'quick-model.' + preset.id,
                label: () => (name || (custom
                  ? positionLabel
                  : t('shortcut' + preset.label[0].toUpperCase() + preset.label.slice(1)))),
                aliases: [positionLabel, builtinAlias, name].filter(Boolean),
                defaults: shortcutDefaults(preset.code),
                regions: ['page', 'editable'],
                modals: [],
                resolve() {
                  if (ctx.layout.panelInfo.getSnapshot().activePanelId !== null) return { status: 'pass' };
                  const sessionId = ctx.uiSession.adapter.current.getSnapshot().props.sessionId;
                  const item = getPresets().find(row => row.id === preset.id);
                  if (!sessionId || !item) return { status: 'pass' };
                  let directory;
                  try {
                    directory = ctx.modelDirectories.directoryFor(sessionId);
                  } catch {
                    return { status: 'pass' };
                  }
                  return {
                    status: 'handled',
                    run() {
                      void actions.run(sessionId, directory, item, () => active);
                    },
                  };
                },
              }));
            }
            return created;
          } catch (error) {
            for (const off of created) off();
            throw error;
          }
        }

        function sync() {
          for (const off of offs.splice(0)) off();
          const desired = getPresets().map(item => ({ ...item }));
          try {
            offs.push(...bind(desired));
            restore = desired;
            state.set({ service: shortcuts, error: null });
          } catch (error) {
            try {
              offs.push(...bind(restore));
            } catch {
              for (const off of offs.splice(0)) off();
            }
            state.set({ service: shortcuts, error: error instanceof Error ? error.message : String(error) });
          }
        }

        const unsubscribe = subscribePresets(sync);
        sync();
        return () => {
          active = false;
          unsubscribe();
          for (const off of offs) off();
          state.set({ service: undefined, error: null });
        };
      }, 'quick-model: shortcuts');
    }

    return {
      inject: ['slots', 'locale', 'remote', 'remote.models'],
      apply(ctx) {
        if (!loaded) {
          loaded = true;
          presets = loadPresets();
        }
        ctx.effect(() => ctx.locale.register(NS, copy), 'quick-model: dictionaries');
        const t = ctx.locale.bind(NS);
        const shortcutState = createStore({ service: undefined, error: null });
        const catalogVersion = createStore(0);
        const actions = createSelectionRunner(t);
        const navigationState = createStore(null);
        ctx.effect(() => () => actions.dispose(), 'quick-model: model selection operations');
        const configProps = { locale: ctx.locale, remote: ctx.remote, t, shortcutState, catalogVersion, actions, navigationState };
        ctx.inject(['pluginNavigation'], sub => {
          navigationState.set(sub.pluginNavigation);
          sub.effect(() => () => navigationState.set(null), 'quick-model: configuration navigation');
        });
        const invalidateCatalog = () => catalogVersion.set(catalogVersion.getSnapshot() + 1);
        ctx.on('connection/reset', () => {
          actions.reset();
          invalidateCatalog();
        });
        ctx.effect(() => {
          const offs = ['llm/adapters-updated', 'llm/models-updated', 'settings/document-updated',
            'credentials/record-updated', 'credentials/reference-updated']
            .map(event => ctx.remote.$on(event, invalidateCatalog));
          return () => { for (const off of offs) off(); };
        }, 'quick-model: model catalog changes');
        ctx.effect(() => {
          const refresh = event => {
            if (event.key !== STORAGE_KEY) return;
            presets = loadPresets();
            for (const callback of listeners) callback();
          };
          window.addEventListener('storage', refresh);
          return () => window.removeEventListener('storage', refresh);
        }, 'quick-model: saved preset changes');

        ctx.inject(['modelDirectories'], sub => {
          sub.slots.inject('conversation.input.dock', () => sub.slots.register({
            name: 'conversation.input.dock',
            id: 'quick-model',
            order: 10,
            label: () => t('title'),
          }, function QuickModel(props) {
            return h(PresetEntry, { ...configProps, sessionId: props.sessionId, useSession: props.useSession, directories: sub.modelDirectories, compact: false });
          }));
          sub.slots.inject('conversation.composer.dock', () => sub.slots.register({
            name: 'conversation.composer.dock', id: 'quick-model-compact', order: 2, label: () => t('title'),
          }, function QuickModelCompact(props) {
            return h(PresetEntry, { ...configProps, sessionId: props.sessionId, useSession: props.useSession, useDocumentPortal: props.useDocumentPortal, directories: sub.modelDirectories, compact: true });
          }));
        });

        ctx.slots.inject('plugins.bundle.config', () => ctx.slots.register({
          name: 'plugins.bundle.config',
          key: '@local/quick-model',
        }, function QuickModelBundleConfig(props) {
          return h(PluginConfig, { ...configProps, view: props.view || 'page' });
        }));

        ctx.inject(['shortcuts', 'uiSession', 'layout', 'modelDirectories'], sub => {
          registerShortcuts(sub, shortcutState, t, actions);
        });
      },
    };
  },
});
