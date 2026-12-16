import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const source = readFileSync(new URL('../client.js', import.meta.url), 'utf8');

// Run the actual domain functions, without rendering or emulating React/DOM.
function section(start, end) {
  const first = source.indexOf(start);
  const last = source.indexOf(end, first + start.length);
  assert.ok(first >= 0 && last > first, `Missing source section: ${start}`);
  return source.slice(first, last);
}

function domain({ stored = null, rejectWrite = false } = {}) {
  const storage = {
    getItem: () => stored,
    setItem(_key, value) {
      if (rejectWrite) throw new Error('Storage unavailable');
      stored = value;
    },
  };
  const code = [
    "const STORAGE_KEY = 'test-owned-key';",
    section('    const DEFAULTS = [', '    const EMPTY_KEYS'),
    section('    const listeners = new Set();', '    function localeIdOf'),
    section('    function createStore', '    function sameChoice'),
    section('    function shortcutDefaults', '    function Picker'),
    section('    function registerShortcuts', "    return {\n      inject:"),
    '({ getPresets, savePresets, loadPresets, subscribePresets, withAddedPreset, withoutPreset, reorderPresets, presetTitle, createStore, choiceOf, shortcutDefaults, groupsFromCatalog, createSelectionRunner, presetSurface, nextEnabledIndex, selectedPresetIndex, currentChoiceView, registerShortcuts })',
  ].join('\n');
  return vm.runInNewContext(code, { localStorage: storage });
}

const groups = [{
  id: 'deepseek-account',
  models: [
    { id: 'deepseek-flash', reasoning: { efforts: [{ id: 'low' }, { id: 'high' }] } },
    { id: 'deepseek-v4-pro', reasoning: { efforts: [{ id: 'max' }] } },
    { id: 'plain-model' },
  ],
}];

const copy = value => JSON.parse(JSON.stringify(value));
const settled = () => new Promise(resolve => setImmediate(resolve));

function shortcutHarness(api, { registerFailure, load } = {}) {
  const commands = new Map();
  const effects = [];
  const calls = [];
  let panel = null;
  let session = 'session-a';
  let selectionResult = { ok: true };
  const state = api.createStore({ service: undefined, error: null });
  const actions = api.createSelectionRunner(key => key);
  const ctx = {
    shortcuts: {
      register(command) {
        if (command.id === registerFailure) throw new Error('Shortcut conflict');
        assert.ok(!commands.has(command.id));
        commands.set(command.id, command);
        return () => commands.delete(command.id);
      },
    },
    layout: { panelInfo: { getSnapshot: () => ({ activePanelId: panel }) } },
    uiSession: { adapter: { current: { getSnapshot: () => ({ props: { sessionId: session } }) } } },
    modelDirectories: {
      directoryFor(sessionId) {
        return {
          load: load || (() => Promise.resolve({ groups })),
          select(selection) {
            calls.push({ sessionId, selection });
            return Promise.resolve(selectionResult);
          },
        };
      },
    },
    effect(callback) {
      const dispose = callback();
      effects.push(dispose);
      return dispose;
    },
  };
  api.registerShortcuts(ctx, state, key => key, actions);
  return {
    commands, state, calls, actions,
    setPanel: value => { panel = value; },
    setSession: value => { session = value; },
    failSelection: () => { selectionResult = { ok: false, error: { message: 'Writer held' } }; },
    dispose: () => effects.reverse().forEach(off => off()),
  };
}

test('saved provider is not silently replaced, and unavailable effort is rejected', () => {
  const api = domain();
  assert.equal(api.choiceOf(groups, { provider: 'offline-provider', model: 'deepseek-flash', effort: 'low' }), null);
  assert.equal(api.choiceOf(groups, { model: 'deepseek-flash', effort: 'max' }), null);
  assert.deepEqual(copy(api.choiceOf(groups, { model: 'deepseek-flash', effort: 'low' })), {
    provider: 'deepseek-account', model: 'deepseek-flash', reasoningEffort: 'low',
  });
});

test('the first message moves presets from cards to the compact footer, and a new chat restores cards', () => {
  const api = domain();
  assert.equal(api.presetSurface(true), 'cards');
  assert.equal(api.presetSurface(false), 'compact');
  assert.equal(api.presetSurface(true), 'cards');
});

test('an unresolved session does not show both preset surfaces', () => {
  const api = domain();
  assert.equal(api.presetSurface(undefined), null);
  assert.equal(api.presetSurface(null), null);
});

test('banner keyboard navigation skips disabled options and wraps horizontally', () => {
  const api = domain();
  const enabled = [true, false, true, true];
  assert.equal(api.nextEnabledIndex(enabled, 0, 'ArrowRight'), 2);
  assert.equal(api.nextEnabledIndex(enabled, 3, 'ArrowRight'), 0);
  assert.equal(api.nextEnabledIndex(enabled, 0, 'ArrowLeft'), 3);
});

test('menu navigation handles a disabled current item, Home, and End', () => {
  const api = domain();
  const enabled = [false, true, false, true];
  assert.equal(api.nextEnabledIndex(enabled, 0, 'ArrowDown'), 1);
  assert.equal(api.nextEnabledIndex(enabled, -1, 'ArrowUp'), 3);
  assert.equal(api.nextEnabledIndex(enabled, 3, 'Home'), 1);
  assert.equal(api.nextEnabledIndex(enabled, 1, 'End'), 3);
});

test('menu with no enabled controls has no invalid focus target', () => {
  const api = domain();
  assert.equal(api.nextEnabledIndex([], -1, 'ArrowDown'), -1);
  assert.equal(api.nextEnabledIndex([false, false], 0, 'ArrowRight'), -1);
});

test('the current-selection capsule shows the provider model and its default effort', () => {
  const api = domain();
  const catalog = [{ id: 'account', models: [{ id: 'model', name: 'Astra', reasoning: {
    defaultEffort: 'high', efforts: [{ id: 'high', name: 'High' }, { id: 'max', name: 'Maximum' }],
  } }] }];
  assert.deepEqual(copy(api.currentChoiceView(catalog, { provider: 'account', model: 'model' }, 'Presets')), {
    modelName: 'Astra', effortName: 'High',
  });
  assert.equal(api.currentChoiceView(catalog, { provider: 'account', model: 'model', reasoningEffort: 'max' }, 'Presets').effortName, 'Maximum');
});

test('the capsule never substitutes another provider when its current model is unavailable', () => {
  const api = domain();
  const catalog = [{ id: 'other', models: [{ id: 'model', name: 'Other provider model' }] }];
  assert.deepEqual(copy(api.currentChoiceView(catalog, { provider: 'offline', model: 'model', reasoningEffort: 'high' }, 'Presets')), {
    modelName: 'model', effortName: 'high',
  });
  assert.deepEqual(copy(api.currentChoiceView(catalog, null, 'Presets')), { modelName: 'Presets', effortName: '' });
});

test('models with no reasoning metadata omit the effort field', () => {
  const api = domain();
  assert.deepEqual(copy(api.choiceOf(groups, { model: 'plain-model', effort: '' })), {
    provider: 'deepseek-account', model: 'plain-model',
  });
});

test('failed storage write leaves published presets and subscribers untouched', () => {
  const api = domain({ rejectWrite: true });
  const previous = api.getPresets();
  let notifications = 0;
  api.subscribePresets(() => notifications++);
  assert.throws(() => api.savePresets([{ id: 'fast', model: 'plain-model', effort: '' }]), /Storage unavailable/);
  assert.equal(api.getPresets(), previous);
  assert.equal(notifications, 0);
});

test('catalog failure is propagated instead of looking like an empty successful list', () => {
  const api = domain();
  assert.throws(() => api.groupsFromCatalog({ ok: false, error: { message: 'Disconnected' } }), /Disconnected/);
  assert.equal(api.groupsFromCatalog({ ok: true, value: { groups } }), groups);
});

test('defaults keep supported desktop/web bindings and omit unsupported Linux Web', () => {
  const bindings = copy(domain().shortcutDefaults('Digit1'));
  assert.equal(bindings['web:linux'], undefined);
  for (const profile of ['desktop:windows', 'desktop:macos', 'desktop:linux', 'web:windows', 'web:macos']) {
    assert.deepEqual(bindings[profile], { code: 'Digit1', modifiers: ['primary', 'alt'] });
  }
});

test('shortcuts register and dispose together; editable input is supported', () => {
  const harness = shortcutHarness(domain());
  assert.equal(harness.commands.size, 3);
  for (const command of harness.commands.values()) assert.ok(command.regions.includes('editable'));
  harness.dispose();
  assert.equal(harness.commands.size, 0);
});

test('shortcut captures the visible session during resolve, before a navigation race', async () => {
  const harness = shortcutHarness(domain());
  const resolution = harness.commands.get('quick-model.fast').resolve();
  assert.equal(resolution.status, 'handled');
  harness.setSession('session-b');
  resolution.run();
  await settled();
  assert.deepEqual(copy(harness.calls), [{
    sessionId: 'session-a',
    selection: { provider: 'deepseek-account', model: 'deepseek-flash', reasoningEffort: 'low' },
  }]);
  harness.dispose();
});

test('no visible conversation means pass; no background session is selected', () => {
  const harness = shortcutHarness(domain());
  harness.setPanel('plugins');
  assert.equal(harness.commands.get('quick-model.fast').resolve().status, 'pass');
  harness.setPanel(null);
  harness.setSession(undefined);
  assert.equal(harness.commands.get('quick-model.fast').resolve().status, 'pass');
  assert.equal(harness.calls.length, 0);
  harness.dispose();
});

test('unload cancels a shortcut still waiting for its model catalog', async () => {
  const deferred = Promise.withResolvers();
  const harness = shortcutHarness(domain(), { load: () => deferred.promise });
  harness.commands.get('quick-model.fast').resolve().run();
  harness.dispose();
  deferred.resolve({ groups });
  await settled();
  assert.equal(harness.calls.length, 0);
});

test('registration failure rolls back earlier commands and publishes its reason', () => {
  const harness = shortcutHarness(domain(), { registerFailure: 'quick-model.balanced' });
  assert.equal(harness.commands.size, 0);
  assert.match(harness.state.getSnapshot().error, /Shortcut conflict/);
  harness.dispose();
});

test('selection failures remain visible instead of being swallowed', async () => {
  const harness = shortcutHarness(domain());
  harness.failSelection();
  harness.commands.get('quick-model.fast').resolve().run();
  await settled();
  assert.match(harness.actions.feedback.getSnapshot().error, /Writer held/);
  assert.equal(harness.actions.feedback.getSnapshot().preset.id, 'fast');
  harness.dispose();
});

test('an older late failure cannot replace feedback from a newer successful choice', async () => {
  const api = domain();
  const actions = api.createSelectionRunner(key => key);
  const oldResult = Promise.withResolvers();
  let calls = 0;
  const directory = {
    load: () => Promise.resolve({ groups }),
    select: () => ++calls === 1 ? oldResult.promise : Promise.resolve({ ok: true }),
  };
  const old = actions.run('session-a', directory, api.getPresets()[0]);
  await settled();
  assert.equal(await actions.run('session-a', directory, api.getPresets()[1]), true);
  oldResult.resolve({ ok: false, error: { message: 'An obsolete failure' } });
  assert.equal(await old, false);
  assert.equal(actions.feedback.getSnapshot().error, null);
});

test('a newer choice supersedes an older choice still loading its catalog', async () => {
  const api = domain();
  const actions = api.createSelectionRunner(key => key);
  const catalog = Promise.withResolvers();
  const selected = [];
  const directory = {
    load: () => catalog.promise,
    select: selection => { selected.push(selection); return Promise.resolve({ ok: true }); },
  };
  const first = actions.run('session-a', directory, api.getPresets()[0]);
  const latest = actions.run('session-a', directory, api.getPresets()[1]);
  catalog.resolve({ groups });
  assert.equal(await first, false);
  assert.equal(await latest, true);
  assert.equal(selected.length, 1);
  assert.equal(selected[0].reasoningEffort, 'high');
});

test('a button choice through the shared runner clears an earlier shortcut failure', async () => {
  const api = domain();
  const harness = shortcutHarness(api);
  harness.failSelection();
  harness.commands.get('quick-model.fast').resolve().run();
  await settled();
  assert.match(harness.actions.feedback.getSnapshot().error, /Writer held/);
  const directory = {
    load: () => Promise.resolve({ groups }),
    select: () => Promise.resolve({ ok: true }),
  };
  assert.equal(await harness.actions.run('session-a', directory, api.getPresets()[1]), true);
  assert.equal(harness.actions.feedback.getSnapshot().error, null);
  assert.equal(harness.state.getSnapshot().error, null);
  harness.dispose();
});

test('reconnection invalidates an old request before it selects a model', async () => {
  const api = domain();
  const actions = api.createSelectionRunner(key => key);
  const catalog = Promise.withResolvers();
  let selections = 0;
  const directory = {
    load: () => catalog.promise,
    select: () => { selections++; return Promise.resolve({ ok: true }); },
  };
  const pending = actions.run('session-a', directory, api.getPresets()[0]);
  actions.reset();
  catalog.resolve({ groups });
  assert.equal(await pending, false);
  assert.equal(selections, 0);
  assert.equal(actions.feedback.getSnapshot().error, null);
});

test('a failure from a previous session cannot overwrite the latest session feedback', async () => {
  const api = domain();
  const actions = api.createSelectionRunner(key => key);
  const oldResult = Promise.withResolvers();
  const oldDirectory = { load: () => Promise.resolve({ groups }), select: () => oldResult.promise };
  const newDirectory = { load: () => Promise.resolve({ groups }), select: () => Promise.resolve({ ok: true }) };
  const pending = actions.run('session-a', oldDirectory, api.getPresets()[0]);
  await settled();
  await actions.run('session-b', newDirectory, api.getPresets()[1]);
  oldResult.resolve({ ok: false, error: { message: 'Old session failure' } });
  await pending;
  assert.equal(actions.feedback.getSnapshot().sessionId, 'session-b');
  assert.equal(actions.feedback.getSnapshot().error, null);
});

test('retrying a failed selection actually submits that preset again and clears its error', async () => {
  const api = domain();
  const actions = api.createSelectionRunner(key => key);
  const selections = [];
  const directory = {
    load: () => Promise.resolve({ groups }),
    select(selection) {
      selections.push(selection);
      return Promise.resolve(selections.length === 1
        ? { ok: false, error: { message: 'Temporary refusal' } } : { ok: true });
    },
  };
  assert.equal(await actions.run('session-a', directory, api.getPresets()[0]), false);
  const failedPreset = actions.feedback.getSnapshot().preset;
  assert.match(actions.feedback.getSnapshot().error, /Temporary refusal/);
  assert.equal(await actions.run('session-a', directory, failedPreset), true);
  assert.equal(selections.length, 2);
  assert.deepEqual(copy(selections[1]), copy(selections[0]));
  assert.equal(actions.feedback.getSnapshot().error, null);
});

test('legacy three-preset storage still loads, and a missing effort keeps that default', () => {
  const api = domain({ stored: JSON.stringify({
    fast: { model: 'plain-model', effort: '', provider: 'acct' },
    balanced: { model: 'deepseek-flash', effort: 'low' },
    deep: { model: 'nope' },
  }) });
  const loaded = api.loadPresets();
  assert.equal(loaded.length, 3);
  assert.equal(loaded[0].model, 'plain-model');
  assert.equal(loaded[0].provider, 'acct');
  assert.equal(loaded[0].code, 'Digit1');
  assert.equal(loaded[1].effort, 'low');
  assert.equal(loaded[2].model, 'deepseek-v4-pro');
  assert.equal(loaded[2].effort, 'max');
});

test('added presets stop at five, keep the original three, and round-trip a custom name', () => {
  const api = domain();
  let list = api.getPresets();
  list = api.withAddedPreset(list);
  list = api.withAddedPreset(list);
  list = api.withAddedPreset(list);
  assert.deepEqual(copy(list.map(item => item.id)), ['fast', 'balanced', 'deep', 'extra-1', 'extra-2']);
  assert.deepEqual(copy(list.map(item => item.code)), ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5']);
  api.savePresets(list.map((item, index) => (index === 3 ? { ...item, name: '  Night shift  ' } : item)));
  const loaded = api.loadPresets();
  assert.equal(loaded.length, 5);
  assert.equal(loaded[3].name, 'Night shift');
  assert.equal(loaded[3].code, 'Digit4');
  assert.equal(api.withoutPreset(loaded, 'fast').some(item => item.id === 'fast'), true);
  assert.equal(api.withoutPreset(loaded, 'extra-1').some(item => item.id === 'extra-1'), false);
  assert.equal(api.presetTitle(loaded[3], 3, key => key), 'Night shift');
  assert.equal(api.presetTitle(loaded[4], 4, key => (key === 'extraPreset' ? 'Preset {n}' : key)), 'Preset 5');
  assert.equal(api.presetTitle(loaded[0], 0, key => (key === 'fast' ? 'Fast' : key)), 'Fast');
});

test('stored presets above five and broken rows are reduced to the original three plus two extras', () => {
  const api = domain({ stored: JSON.stringify({ v: 2, items: [
    { id: 'fast', model: 'm', effort: 'low', code: 'Digit1' },
    { id: 'balanced', model: 'm', effort: 'high', code: 'Digit2' },
    { id: 'deep', model: 'm', effort: 'max', code: 'Digit3' },
    { id: 'extra-1', model: 'm', effort: '', code: 'Digit4', name: 'A' },
    { id: 'extra-2', model: 'm', effort: '', code: 'Digit5', name: 'B' },
    { id: 'extra-3', model: 'm', effort: '', name: 'C' },
    { id: 'extra-1', model: 'other', effort: '', name: 'dup' },
    { id: 'nope', model: '', effort: '' },
  ] }) });
  const loaded = api.loadPresets();
  assert.deepEqual(copy(loaded.map(item => item.id)), ['fast', 'balanced', 'deep', 'extra-1', 'extra-2']);
  assert.equal(loaded[3].name, 'A');
  assert.equal(loaded.find(item => item.id === 'balanced').name, undefined);
});

test('presets keep a dragged order and built-in presets can be renamed', () => {
  const api = domain();
  const harness = shortcutHarness(api);
  const named = api.getPresets().map(item => (item.id === 'fast' ? { ...item, name: '  Sprint  ' } : item));
  const moved = api.reorderPresets(named, 'deep', 0);
  assert.deepEqual(copy(moved.map(item => item.id)), ['deep', 'fast', 'balanced']);
  assert.deepEqual(copy(moved.map(item => item.code)), ['Digit1', 'Digit2', 'Digit3']);
  api.savePresets(moved);
  const loaded = api.loadPresets();
  assert.equal(loaded[0].id, 'deep');
  assert.equal(loaded.find(item => item.id === 'fast').name, 'Sprint');
  assert.equal(api.presetTitle(loaded.find(item => item.id === 'fast'), 1, key => (key === 'fast' ? 'Fast' : key)), 'Sprint');
  assert.equal(harness.commands.get('quick-model.deep').defaults['web:windows'].code, 'Digit1');
  assert.equal(harness.commands.get('quick-model.fast').label(), 'Sprint');
  assert.equal(api.reorderPresets(loaded, 'missing', 1).map(item => item.id).join(','), loaded.map(item => item.id).join(','));
  harness.dispose();
});

test('a saved custom order is kept and extras beyond five are dropped from the end', () => {
  const api = domain({ stored: JSON.stringify({ v: 2, items: [
    { id: 'extra-1', model: 'm', effort: '', name: 'A' },
    { id: 'deep', model: 'deepseek-v4-pro', effort: 'max', name: 'Think' },
    { id: 'fast', model: 'plain-model', effort: '' },
    { id: 'extra-2', model: 'm', effort: '' },
    { id: 'balanced', model: 'deepseek-flash', effort: 'high' },
    { id: 'extra-3', model: 'm', effort: '' },
  ] }) });
  const loaded = api.loadPresets();
  assert.deepEqual(copy(loaded.map(item => item.id)), ['extra-1', 'deep', 'fast', 'extra-2', 'balanced']);
  assert.equal(loaded.find(item => item.id === 'deep').name, 'Think');
  assert.equal(loaded.find(item => item.id === 'balanced').code, 'Digit5');
});

test('only the first preset matching the current model counts as selected', () => {
  const api = domain();
  assert.equal(api.selectedPresetIndex([false, true, true]), 1);
  assert.equal(api.selectedPresetIndex([true, true]), 0);
  assert.equal(api.selectedPresetIndex([false, false]), -1);
  assert.equal(api.selectedPresetIndex([]), -1);
});

test('adding a preset registers its shortcut and removing it disposes that shortcut', () => {
  const api = domain();
  const harness = shortcutHarness(api);
  api.savePresets(api.withAddedPreset(api.withAddedPreset(api.getPresets())));
  assert.equal(harness.commands.size, 5);
  assert.equal(harness.commands.get('quick-model.extra-2').defaults['desktop:linux'].code, 'Digit5');
  assert.equal(harness.commands.get('quick-model.extra-2').label(), 'shortcutExtra');
  assert.ok(harness.commands.get('quick-model.extra-2').aliases.includes('shortcutExtra'));
  assert.equal(harness.commands.get('quick-model.fast').regions.includes('editable'), true);
  api.savePresets(api.getPresets().map(item => (item.id === 'extra-2' ? { ...item, name: 'Night' } : item)));
  assert.equal(harness.commands.get('quick-model.extra-2').label(), 'Night');
  assert.ok(harness.commands.get('quick-model.extra-2').aliases.includes('shortcutExtra'));
  const shifted = api.withoutPreset(api.getPresets(), 'extra-1');
  assert.equal(shifted.find(item => item.id === 'extra-2').code, 'Digit4');
  api.savePresets(shifted);
  assert.equal(harness.commands.get('quick-model.extra-2').defaults['web:windows'].code, 'Digit4');
  api.savePresets(api.withoutPreset(api.getPresets(), 'extra-2'));
  assert.equal(harness.commands.size, 3);
  assert.equal(harness.commands.has('quick-model.fast'), true);
  assert.equal(harness.commands.has('quick-model.extra-2'), false);
  harness.dispose();
  assert.equal(harness.commands.size, 0);
});
