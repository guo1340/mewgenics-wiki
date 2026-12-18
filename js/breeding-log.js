(function () {
  'use strict';

  const stats = ['Strength', 'Dexterity', 'Constitution', 'Intelligence', 'Charisma', 'Speed', 'Luck'];
  const key = 'mw:breeding-log:v1';
  const fold = s => s.trim().toLowerCase();

  function classify(a, b, c) {
    if (![a, b, c].every(n => Number.isInteger(n) && n >= 0 && n <= 99)) {
      throw new RangeError('Use whole starting values from 0 to 99.');
    }
    if (c !== a && c !== b) return 'other';
    if (a === b) return 'same';
    return c === Math.max(a, b) ? 'higher' : 'lower';
  }

  function validate(row) {
    if (!row || typeof row !== 'object' || Array.isArray(row)) throw new Error('Missing observation.');
    const result = {};
    for (const field of ['group', 'parentA', 'parentB', 'kitten', 'stat']) {
      const label = row[field];
      if (typeof label !== 'string' || !label.trim() || label.trim().length > 48 || /[\u0000-\u001f\u007f]/.test(label)) {
        throw new Error('Use a label of 1 to 48 characters in each text field.');
      }
      result[field] = label.trim();
    }
    if (!stats.includes(result.stat)) throw new Error('Choose a starting stat.');
    if (new Set([result.parentA, result.parentB, result.kitten].map(fold)).size !== 3) {
      throw new Error('Give each of the three cats a different label. Add a number if two names match.');
    }
    const { a, b, c } = row;
    classify(a, b, c);
    return { ...result, a, b, c };
  }

  function summarize(rows) {
    if (!Array.isArray(rows)) throw new Error('Expected a list of observations.');
    const groups = new Map();
    for (const raw of rows) {
      const row = validate(raw);
      const { group, stat, parentA, parentB, a, b, c } = row;
      const pair = [[fold(parentA), a], [fold(parentB), b]];
      if (pair[0][0] > pair[1][0]) pair.reverse();
      const id = JSON.stringify([fold(group), stat, ...pair]);
      if (!groups.has(id)) {
        groups.set(id, { group, parentA, parentB, stat, a, b, n: 0, higher: 0, lower: 0, same: 0, other: 0 });
      }
      const counts = groups.get(id);
      counts.n += 1;
      counts[classify(a, b, c)] += 1;
    }
    return Array.from(groups.values());
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = { classify, validate, summarize };
  if (typeof document === 'undefined') return;
  const get = id => document.getElementById('breeding-' + id);
  const form = get('form');
  if (!form) return;
  const field = name => form.elements.namedItem(name);
  const summary = get('summary');
  const list = get('rows');
  const message = get('message');
  const clear = get('clear');
  const backup = get('backup');
  const saved = get('storage');
  const outcomes = { higher: 'Higher', lower: 'Lower', same: 'Equal parents', other: 'Neither' };
  let rows = [];
  let raw = null;
  let temporary = false;
  let damaged = false;
  let locked = false;

  function uniqueRows(data) {
    if (!Array.isArray(data)) throw new Error('The file is not a list.');
    const ids = new Set();
    return data.map(rawRow => {
      const row = validate(rawRow);
      const id = JSON.stringify([fold(row.group), row.stat, fold(row.kitten)]);
      if (ids.has(id)) throw new Error('That kitten already has this stat in this group. Use distinct labels or remove the old observation first.');
      ids.add(id);
      return row;
    });
  }

  function text(tag, content) {
    const node = document.createElement(tag);
    node.textContent = content;
    return node;
  }

  function render() {
    summary.replaceChildren();
    list.replaceChildren();
    form.querySelector('fieldset').disabled = locked || damaged;
    clear.disabled = locked || (!damaged && !rows.length);
    backup.disabled = !damaged && !rows.length;
    if (damaged) return;
    if (!rows.length) {
      summary.append(text('p', 'No observations yet. Enter your first kitten above.'));
      return;
    }
    for (const s of summarize(rows)) {
      const card = document.createElement('section');
      card.append(text('h4', s.group + ' · ' + s.stat));
      card.append(text('p', s.parentA + ' (' + s.a + ') × ' + s.parentB + ' (' + s.b + ') · ' + s.n + (s.n === 1 ? ' kitten' : ' kittens')));
      const scores = document.createElement('dl');
      for (const id of Object.keys(outcomes)) {
        const cell = document.createElement('div');
        cell.append(text('dt', outcomes[id]), text('dd', String(s[id])));
        scores.append(cell);
      }
      card.append(scores);
      summary.append(card);
    }
    // Match by kitten identity within a group, regardless of parent order.
    const kittens = new Map();
    for (const r of rows) {
      const id = JSON.stringify([fold(r.group), fold(r.kitten)]);
      if (!kittens.has(id)) kittens.set(id, []);
      kittens.get(id).push(r);
    }
    const combined = document.createElement('ul');
    for (const entries of kittens.values()) {
      if (entries.length < 2) continue;
      const pair = r => JSON.stringify([fold(r.parentA), fold(r.parentB)].sort());
      const first = entries[0];
      const label = first.group + ' · ' + first.kitten + ' — ';
      const results = entries.map(r => r.stat + ' ' + r.c + ' (' + outcomes[classify(r.a, r.b, r.c)] + ')');
      combined.append(text('li', label + (entries.every(r => pair(r) === pair(first))
        ? results.join(', ')
        : 'Parent labels differ. Check the observations before comparing stats.')));
    }
    if (combined.childElementCount) summary.append(text('h3', 'Stats by kitten'), combined);
    rows.forEach((r, i) => {
      const line = document.createElement('li');
      line.append(text('span', r.group + ' · ' + r.stat + ' · ' + r.parentA + ' ' + r.a + ' × ' + r.parentB + ' ' + r.b +
        ' → ' + r.kitten + ' ' + r.c + ' · ' + outcomes[classify(r.a, r.b, r.c)]));
      const remove = text('button', 'Remove');
      remove.type = 'button';
      remove.disabled = locked;
      remove.setAttribute('aria-label', 'Remove ' + r.kitten + ' · ' + r.stat + ' · ' + r.group);
      remove.addEventListener('click', () => {
        if (!window.confirm('Remove this observation for ' + r.kitten + '?')) return;
        if (save(rows.filter((x, index) => i !== index))) message.textContent = 'Removed the observation.';
      });
      line.append(remove);
      list.prepend(line);
    });
  }

  function lock() {
    locked = true;
    saved.textContent = 'The saved log changed in another tab. Reload before editing. You can still download this tab’s copy.';
    render();
  }

  function save(next) {
    if (locked) return false;
    if (!temporary) {
      try {
        if (window.localStorage.getItem(key) !== raw) {
          lock();
          return false;
        }
        const updated = next.length ? JSON.stringify(next) : null;
        if (updated === null) window.localStorage.removeItem(key);
        else window.localStorage.setItem(key, updated);
        raw = updated;
      } catch {
        message.textContent = 'Could not save the change. Your current log is unchanged. Check browser storage or download a copy.';
        return false;
      }
    }
    damaged = false;
    rows = next;
    saved.textContent = temporary
      ? 'Storage is unavailable. Entries last only in this tab until you reload or leave. Download a copy to keep them.'
      : 'Saved in this browser on this device. Clearing site data removes this log.';
    render();
    return true;
  }

  try {
    raw = window.localStorage.getItem(key);
  } catch {
    temporary = true;
  }
  if (raw !== null) {
    try {
      rows = uniqueRows(JSON.parse(raw));
    } catch {
      damaged = true;
    }
  }
  saved.textContent = damaged
    ? 'The saved log could not be read safely. It is unchanged. Download the original before clearing it.'
    : temporary
      ? 'Storage is unavailable. Entries last only in this tab until you reload or leave. Download a copy to keep them.'
      : 'Entries stay in this browser on this device. Clearing site data removes this log.';
  window.addEventListener('storage', e => {
    if (!temporary && (e.key === key || e.key === null)) lock();
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (damaged || locked) return;
    const entry = {};
    for (const id of ['group', 'parentA', 'parentB', 'kitten', 'stat']) entry[id] = field(id).value;
    for (const id of ['a', 'b', 'c']) {
      const value = field(id).value.trim();
      if (!/^\d{1,2}$/.test(value)) {
        message.textContent = 'Use whole starting values from 0 to 99. Enter a value for each cat.';
        field(id).focus();
        return;
      }
      entry[id] = Number(value);
    }
    try {
      if (!save(uniqueRows([...rows, entry]))) return;
      message.textContent = 'Added ' + entry.kitten.trim() + '. ' + rows.length + (rows.length === 1 ? ' observation.' : ' observations.');
      field('kitten').value = '';
      field('c').value = '';
      field('kitten').focus();
    } catch (err) {
      message.textContent = err.message;
    }
  });
  clear.addEventListener('click', () => {
    if (window.confirm('Permanently clear the whole breeding log in this browser? This cannot be undone.') && save([])) {
      form.reset();
      message.textContent = 'Log cleared.';
    }
  });
  backup.addEventListener('click', () => {
    const file = new Blob([damaged ? raw : JSON.stringify(rows, null, 2)], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(file);
    link.download = 'mewgenics-observations.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  });
  render();
  get('tool').hidden = false;
})();
