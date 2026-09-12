const test = require('node:test');
const assert = require('node:assert/strict');
const {
  parseLibrary,
  emptyLibrary,
  validateUrl,
  filterLinks,
  STORAGE_KEY,
  LEGACY_KEY,
} = require('../.test-build/lib/library');
const { loadLibrary, createLibraryWriter } = require('../.test-build/lib/storage');
const link = {
  id: 'one',
  title: 'Guide',
  url: 'https://example.com',
  tags: ['read'],
  createdAt: '2026-09-11T00:00:00.000Z',
};
test('migration preserves custom folder names, links, and visit metadata', () => {
  const data = parseLibrary(
    null,
    JSON.stringify([{ ...link, folder: 'All links', lastVisited: link.createdAt }])
  );
  assert.equal(data.folders.find((f) => f.id === data.links[0].folderId).name, 'All links');
  assert.equal(data.links[0].lastVisited, link.createdAt);
  assert.deepEqual(parseLibrary(JSON.stringify(data), null), data);
});
test('empty folders survive round trips and reserved display names stay distinct', () => {
  const data = emptyLibrary();
  data.folders.push({ id: 'custom', name: 'No folder' });
  data.links.push({ ...link, folderId: 'custom' }, { ...link, id: 'two' });
  const restored = parseLibrary(JSON.stringify(data), null);
  assert.equal(restored.folders.length, 4);
  assert.equal(filterLinks(restored, 'custom', '', true).length, 1);
  assert.equal(filterLinks(restored, null, '', true).length, 2);
});
test('corrupt and unknown storage is rejected', () => {
  for (const raw of [
    '{',
    'null',
    '{"version":2}',
    JSON.stringify({ ...emptyLibrary(), links: [{ ...link, tags: null }] }),
  ])
    assert.throws(() => parseLibrary(raw, null));
});
test('URL validation trims input, preserves paths and query strings, rejects invalid schemes', () => {
  assert.equal(validateUrl(' example.com/path?a=1#top '), 'https://example.com/path?a=1#top');
  assert.equal(validateUrl('HTTPS://example.com/A?x=Y'), 'HTTPS://example.com/A?x=Y');
  for (const url of [
    '',
    'hello world',
    'httpjunk',
    'javascript:alert(1)',
    'ftp://example.com',
    'https://',
    'https://user:pass@example.com',
  ])
    assert.throws(() => validateUrl(url));
});
test('search matches folder names and tags without escaping the active folder', () => {
  const data = emptyLibrary();
  data.links = [
    { ...link, folderId: data.folders[0].id },
    { ...link, id: 'two', title: 'Other', folderId: data.folders[1].id },
  ];
  assert.equal(filterLinks(data, null, ' inbox ', true).length, 1);
  assert.equal(filterLinks(data, data.folders[0].id, 'other', true).length, 0);
  assert.equal(filterLinks(data, null, 'READ', true).length, 2);
});
test('failed writes leave displayed state unchanged and subsequent saves recover', async () => {
  let fail = true;
  let displayed = emptyLibrary();
  const writer = createLibraryWriter(
    {
      setItem: async () => {
        if (fail) throw Error('disk');
      },
    },
    displayed,
    (next) => (displayed = next)
  );
  await assert.rejects(writer((data) => ({ ...data, links: [link] })));
  assert.equal(displayed.links.length, 0);
  fail = false;
  await writer((data) => ({ ...data, links: [link] }));
  assert.equal(displayed.links.length, 1);
});
test('queued writes build on the last successful state', async () => {
  let displayed = emptyLibrary();
  const writer = createLibraryWriter(
    { setItem: async () => {} },
    displayed,
    (next) => (displayed = next)
  );
  await Promise.all([
    writer((data) => ({ ...data, links: [...data.links, link] })),
    writer((data) => ({ ...data, links: [...data.links, { ...link, id: 'two' }] })),
  ]);
  assert.equal(displayed.links.length, 2);
});
test('migration commits a new key without deleting legacy storage', async () => {
  const values = new Map([[LEGACY_KEY, JSON.stringify([link])]]);
  const storage = {
    getItem: async (key) => values.get(key) ?? null,
    setItem: async (key, value) => {
      values.set(key, value);
    },
  };
  await loadLibrary(storage);
  assert.ok(values.has(LEGACY_KEY));
  assert.ok(values.has(STORAGE_KEY));
});
test('read failures propagate instead of overwriting storage', async () => {
  let writes = 0;
  await assert.rejects(
    loadLibrary({
      getItem: async () => {
        throw Error('disk');
      },
      setItem: async () => {
        writes++;
      },
    })
  );
  assert.equal(writes, 0);
});
