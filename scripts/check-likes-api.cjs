// Tests the real Express route against a deterministic in-memory database double.
// No external database is contacted or modified.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { createRequire } = require('node:module');
const dependency = createRequire(path.resolve(__dirname, '../artifacts/api-server/package.json'));
const express = dependency('express');
const records = new Map();
let fail = false;
const PortfolioLike = {
  async findOne({ visitorId }) { return records.get(visitorId); },
  async countDocuments() { return [...records.values()].filter(row => row.liked).length; },
  async findOneAndUpdate({ visitorId }, update) {
    if (fail) throw new Error('Database unavailable');
    records.set(visitorId, { liked: update.$set.liked });
  },
};
const source = fs.readFileSync(path.resolve(__dirname, '../artifacts/api-server/src/routes/likes.ts'), 'utf8');
const code = dependency('esbuild').transformSync(source, { loader: 'ts', format: 'cjs' }).code;
const moduleStub = { exports: {} };
vm.runInNewContext(code, { module: moduleStub, exports: moduleStub.exports, require: name => name === '../lib/mongodb' ? { PortfolioLike } : dependency(name) });
const app = express();
app.use(express.json());
app.use('/api', moduleStub.exports.default);
const server = app.listen(0, '127.0.0.1', async () => {
  const base = `http://127.0.0.1:${server.address().port}/api/likes`;
  const visitorId = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
  const secondId = 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb';
  const post = body => fetch(base, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  try {
    assert.equal((await fetch(base)).status, 400);
    assert.equal((await post({ visitorId: { $ne: null }, liked: true })).status, 400);
    assert.equal((await post({ visitorId, liked: 'true' })).status, 400);
    assert.deepEqual(await (await fetch(`${base}?visitorId=${visitorId}`)).json(), { liked: false, count: 0 });
    assert.deepEqual(await (await post({ visitorId, liked: true })).json(), { liked: true, count: 1 });
    assert.deepEqual(await (await post({ visitorId, liked: true })).json(), { liked: true, count: 1 });
    assert.deepEqual(await (await post({ visitorId: secondId, liked: true })).json(), { liked: true, count: 2 });
    assert.deepEqual(await (await post({ visitorId, liked: false })).json(), { liked: false, count: 1 });
    assert.deepEqual(await (await post({ visitorId, liked: false })).json(), { liked: false, count: 1 });
    assert.deepEqual(await (await fetch(`${base}?visitorId=${secondId}`)).json(), { liked: true, count: 1 });
    fail = true;
    const failure = await post({ visitorId, liked: true });
    assert.equal(failure.status, 500);
    assert.deepEqual(await failure.json(), { error: 'Failed to save like' });
    assert.equal(records.get(visitorId).liked, false);
    console.log('Likes API checks passed: validation, shared totals, retry-safe set/unset, remembered state, and failed saves.');
  } catch (error) { console.error(error); process.exitCode = 1; }
  finally { server.close(); }
});
