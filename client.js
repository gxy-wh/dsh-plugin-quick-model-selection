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
        fast: 'Fast',
        balanced: 'Balanced',
        deep: 'Deep',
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
        summary: 'Ctrl+Alt+1, Ctrl+Alt+2, and Ctrl+Alt+3 select the three presets.',
        pageHint: 'Each preset has a model and a reasoning effort. Save keeps the choice on this device.',
      },
      zh: {
        title: '模型预设',
        fast: '快速',
        balanced: '均衡',
        deep: '深入',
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
        summary: 'Ctrl+Alt+1 / 2 / 3 分别选这三个档。',
        pageHint: '每一档选一个模型和一个推理等级。保存后只记在这台设备上。',
      },
    };

    const CSS = [
      '.qmp{box-sizing:border-box;width:calc(100% - 2 * var(--dsh-composer-side-clearance));max-width:var(--dsh-composer-card-max-width);margin:0 auto;display:flex;flex-direction:column;align-items:center;gap:8px;padding:4px 0 10px;color:var(--dsw-alias-label-primary);font:inherit}',
      '.qmp-page{color:var(--dsw-alias-label-primary);font:inherit;display:flex;flex-direction:column;gap:10px}',
      '.qmp-heading{margin:0;font-size:12px;line-height:16px;color:var(--dsw-alias-label-secondary)}',
      '.qmp-row{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;width:100%}',
      '.qmp-choice,.qmp-config,.qmp-save{margin:0;border:1px solid var(--dsw-alias-border-l2);border-radius:10px;background:var(--dsw-alias-bg-layer-1);color:inherit;font:inherit;cursor:pointer}',
      '.qmp-choice{display:flex;flex-direction:column;align-items:flex-start;gap:2px;min-width:112px;max-width:220px;flex:1 1 112px;padding:8px 12px;text-align:left}',
      '.qmp-choice:hover:not(:disabled),.qmp-config:hover,.qmp-save:hover{background:var(--dsw-alias-interactive-bg-hover)}',
      '.qmp-choice:focus-visible,.qmp-config:focus-visible,.qmp-save:focus-visible,.qmp-field select:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}',
      '.qmp-choice.is-selected{border-color:var(--dsw-alias-brand-primary);background:var(--dsw-alias-interactive-bg-active)}',
      '.qmp-choice:disabled,.qmp-save:disabled,.qmp-field select:disabled{cursor:default;opacity:.55}',
      '.qmp-name{font-size:13px;line-height:18px}',
      '.qmp-meta{font-size:11px;line-height:14px;color:var(--dsw-alias-label-secondary)}',
      '.qmp-note,.qmp-error{margin:0;font-size:12px;line-height:16px}',
      '.qmp-note{color:var(--dsw-alias-label-tertiary)}',
      '.qmp-error{color:var(--dsw-alias-state-error-primary)}',
      '.qmp-config,.qmp-save{padding:4px 10px;font-size:12px;line-height:16px}',
      '.qmp-editor{display:flex;flex-direction:column;gap:10px;width:100%;margin-top:4px}',
      '.qmp-field{min-width:0;margin:0;padding:8px 10px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px}',
      '.qmp-field legend{padding:0 4px;font-size:12px}',
      '.qmp-field label{display:flex;flex-direction:column;gap:4px;margin-top:8px;font-size:12px;color:var(--dsw-alias-label-secondary)}',
      '.qmp-field select{min-width:0;width:100%;box-sizing:border-box;font:inherit;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l2);border-radius:8px;padding:6px 8px}',
      '.qmp-actions{display:flex;justify-content:flex-end}',
      '.qmp-compact{container-type:inline-size;container-name:qmpcompact;box-sizing:border-box;display:flex;align-items:center;flex:0 1 176px;min-width:40px;max-width:176px;color:var(--dsw-alias-label-secondary);font:inherit}',
      '.qmp-mini-row{display:flex;align-items:center;gap:2px;min-width:0;width:100%}',
      '.qmp-mini-choice,.qmp-mini-config,.qmp-mini-error{box-sizing:border-box;flex:0 0 auto;min-height:22px;margin:0;padding:1px 5px;border:1px solid transparent;border-radius:5px;background:transparent;color:inherit;font:inherit;font-size:12px;line-height:18px;white-space:nowrap;cursor:pointer}',
      '.qmp-mini-choice:hover:not(:disabled),.qmp-mini-config:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}',
      '.qmp-mini-choice.is-selected{background:var(--dsw-alias-interactive-bg-active);color:var(--dsw-alias-label-primary)}',
      '.qmp-mini-choice:disabled,.qmp-mini-config:disabled{opacity:.5;cursor:default}',
      '.qmp-mini-config{font-size:16px;padding-inline:4px}',
      '.qmp-mini-error{padding-inline:4px;color:var(--dsw-alias-state-error-primary)}',
      '.qmp-mini-choice:focus-visible,.qmp-mini-config:focus-visible,.qmp-mini-select:focus-visible,.qmp-mini-error:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:1px}',
      '.qmp-mini-select{box-sizing:border-box;display:none;min-width:0;width:100%;max-width:100%;min-height:22px;padding:1px 2px;border:1px solid var(--dsw-alias-border-l2);border-radius:5px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);font:inherit;font-size:12px;line-height:18px;text-overflow:ellipsis}',
      '.qmp-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}',
      '@container qmpcompact (max-width:160px){.qmp-mini-row{display:none}.qmp-mini-select{display:block}}',
    ].join('');

    const listeners = new Set();
    let loaded = false;
    let presets = DEFAULTS.map(item => ({ ...item }));

    function loadPresets() {
      try {
        const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
        return DEFAULTS.map(item => {
          const saved = raw && raw[item.id];
          if (!saved || typeof saved.model !== 'string' || typeof saved.effort !== 'string') return { ...item };
          return {
            ...item,
            model: saved.model,
            effort: saved.effort,
            ...(typeof saved.provider === 'string' && saved.provider ? { provider: saved.provider } : {}),
          };
        });
      } catch {
        return DEFAULTS.map(item => ({ ...item }));
      }
    }

    function getPresets() {
      return presets;
    }

    function subscribePresets(callback) {
      listeners.add(callback);
      return () => listeners.delete(callback);
    }

    function savePresets(next) {
      const stored = {};
      for (const item of next) {
        stored[item.id] = {
          model: item.model,
          effort: item.effort,
          ...(item.provider ? { provider: item.provider } : {}),
        };
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
      loaded = true;
      presets = next;
      for (const callback of listeners) callback();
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

    function Picker(props) {
      const sessionId = props.sessionId;
      React.useSyncExternalStore(
        callback => props.locale.subscribe(callback),
        () => localeIdOf(props.locale),
      );
      const chosen = React.useSyncExternalStore(subscribePresets, getPresets);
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

      const buttons = chosen.map(preset => {
        const resolved = loading ? null : preferGroup(groups, preset);
        const effort = resolved && (resolved.model.reasoning?.efforts || []).find(item => item.id === preset.effort);
        const ready = Boolean(choiceOf(groups, preset)) && !loading;
        const pressed = sameChoice(current, preset, resolved);
        const modelName = resolved ? resolved.model.name : preset.model;
        const effortName = effort ? effort.name : preset.effort || label('defaultEffort');
        const combo = (keys.find(row => row.id === 'quick-model.' + preset.id) || {}).keys;
        const comboText = combo && combo.length ? combo.join('') : '';
        const meta = loading
          ? label('loading')
          : (ready ? modelName + ' · ' + effortName + (comboText ? ' · ' + comboText : '') : label('unavailable'));
        return h('button', {
          key: preset.id,
          type: 'button',
          className: (props.compact ? 'qmp-mini-choice' : 'qmp-choice') + (pressed ? ' is-selected' : ''),
          'aria-pressed': pressed ? 'true' : 'false',
          'aria-keyshortcuts': (keys.find(row => row.id === 'quick-model.' + preset.id) || {}).aria,
          disabled: !ready || selecting,
          title: meta,
          onClick: () => {
            choose(preset, ready ? resolved : null).catch(reason => {
              setError(reason instanceof Error ? reason.message : String(reason));
            });
          },
        }, h('span', { className: props.compact ? undefined : 'qmp-name' }, label(preset.label)),
        props.compact ? null : h('span', { className: 'qmp-meta' }, meta));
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
        const currentPreset = chosen.find(preset => sameChoice(current, preset, preferGroup(groups, preset)));
        const compactError = visibleError || shortcutState.error;
        const summary = currentPreset
          ? label(currentPreset.label) + ' · ' + (preferGroup(groups, currentPreset)?.model.name || currentPreset.model) + ' · ' + (currentPreset.effort || label('defaultEffort'))
          : label('title');
        return h('div', { className: 'qmp-compact', role: 'group', 'aria-label': label('title') },
          h('style', null, CSS),
          h('div', { className: 'qmp-mini-row' }, visibleError ? h('button', {
            type: 'button', className: 'qmp-mini-choice qmp-mini-error',
            title: visibleError, 'aria-label': label(operationError ? 'retrySelection' : 'reloadModels'),
            disabled: loading || selecting, onClick: retryFailed,
          }, label('retry')) : buttons,
            h('button', {
              type: 'button', className: 'qmp-mini-config' + (shortcutState.error ? ' qmp-mini-error' : ''),
              title: shortcutState.error ? shortcutState.error + ' · ' + label('configure') : label('configure'),
              'aria-label': shortcutState.error ? label('configure') + ' · ' + shortcutState.error : label('configure'), disabled: !navigation,
              onClick: () => navigation?.openBundle('@local/quick-model'),
            }, shortcutState.error ? '!' : '⋯'),
          ),
          h('select', {
            className: 'qmp-mini-select', value: currentPreset?.id || '',
            title: compactError || summary, 'aria-label': label('title'),
            onChange: event => {
              const value = event.currentTarget.value;
              event.currentTarget.value = currentPreset?.id || '';
              if (value === 'configure') navigation?.openBundle('@local/quick-model');
              else if (value === 'retry') retryFailed();
              else {
                const preset = chosen.find(item => item.id === value);
                if (preset) void choose(preset, preferGroup(groups, preset));
              }
            },
          },
          h('option', { value: '', disabled: true }, label('title')),
          chosen.map(preset => h('option', {
            key: preset.id, value: preset.id, disabled: loading || selecting || !choiceOf(groups, preset),
          }, label(preset.label))),
          visibleError ? h('option', { value: 'retry', disabled: loading || selecting }, label(operationError ? 'retrySelection' : 'reloadModels')) : null,
          h('option', { value: 'configure', disabled: !navigation }, label('configure'))),
          compactError ? h('span', { className: 'qmp-sr', role: 'alert' }, compactError) : null,
        );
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
        }, open ? label('done') : label('configure')),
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
      const shortcutState = React.useSyncExternalStore(props.shortcutState.subscribe, props.shortcutState.getSnapshot);
      const catalogVersion = React.useSyncExternalStore(props.catalogVersion.subscribe, props.catalogVersion.getSnapshot);
      const [groups, setGroups] = React.useState(null);
      const [draft, setDraft] = React.useState(chosen);
      const [note, setNote] = React.useState(null);
      const [error, setError] = React.useState(null);
      const [saveError, setSaveError] = React.useState(null);
      const [retry, setRetry] = React.useState(0);
      const [refreshing, setRefreshing] = React.useState(true);
      const label = props.t;

      React.useEffect(() => {
        setDraft(chosen);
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

      React.useEffect(() => {
        if (!groups || !groups.length) return;
        setDraft(current => current.map(item => {
          const resolved = preferGroup(groups, item);
          if (!resolved) return item;
          if (item.provider === resolved.provider) return item;
          return { ...item, provider: resolved.provider };
        }));
      }, [groups]);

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
        refreshing && groups !== null ? h('p', { className: 'qmp-note', role: 'status' }, label('refreshing')) : null,
        error ? h('p', { className: 'qmp-error', role: 'alert' }, error) : null,
        saveError ? h('p', { className: 'qmp-error', role: 'alert' }, saveError) : null,
        groups !== null && !groups.some(group => group.models?.length) && !error
          ? h('p', { className: 'qmp-note' }, label('noModels')) : null,
        groups !== null && (!groups.some(group => group.models?.length) || error) ? h('button', {
          type: 'button', className: 'qmp-config', disabled: refreshing, onClick: () => setRetry(value => value + 1),
        }, label('retry')) : null,
        (groups === null ? [h('p', { key: 'loading', className: 'qmp-note' }, label('loading'))] : draft.map(preset => {
          const rows = optionsFor();
          const efforts = effortsFor(preset);
          const modelPresent = rows.some(row => row.provider === preset.provider && row.model.id === preset.model);
          const effortPresent = efforts.length ? efforts.some(level => level.id === preset.effort) : preset.effort === '';
          return h('fieldset', { key: preset.id, className: 'qmp-field' },
            h('legend', null, label(preset.label)),
            h('label', null, label('model'), h('select', {
              disabled: !rows.length,
              value: optionValue(preset.provider || '', preset.model),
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
              onChange: event => update(preset.id, { effort: event.target.value }),
            }, !effortPresent ? h('option', { value: preset.effort, disabled: true }, preset.effort + ' · ' + label('unavailable')) : null,
            !efforts.length && !preset.effort ? h('option', { value: '' }, label('defaultEffort')) : null,
            efforts.map(level => h('option', { key: level.id, value: level.id }, level.name || level.id)))),
          );
        })),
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
        dirty && !note ? h('p', { className: 'qmp-note', role: 'status' }, label('unsaved')) : null,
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
        try {
          for (const preset of DEFAULTS) {
            offs.push(shortcuts.register({
              id: 'quick-model.' + preset.id,
              label: () => t('shortcut' + preset.label[0].toUpperCase() + preset.label.slice(1)),
              aliases: [preset.id === 'fast' ? 'Fast model' : preset.id === 'balanced' ? 'Balanced model' : 'Deep model'],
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
          state.set({ service: shortcuts, error: null });
        } catch (error) {
          for (const off of offs.splice(0)) off();
          state.set({ service: shortcuts, error: error instanceof Error ? error.message : String(error) });
        }
        return () => {
          active = false;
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
            return h(PresetEntry, { ...configProps, sessionId: props.sessionId, useSession: props.useSession, directories: sub.modelDirectories, compact: true });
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
