'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { validate, load, save } = require('../src/boundaries.js');
const valid = ['08:00', '12:00', '18:00', '23:00'];

test('accepts four ordered times within a calendar day', () => {
  assert.equal(validate(valid), null);
  assert.equal(validate(['00:00', '00:01', '00:02', '23:59']), null);
});
test('flags the first field out of order', () => {
  assert.equal(validate(['08:00', '07:00', '18:00', '23:00']).index, 1);
});
test('rejects equal adjacent boundaries', () => {
  assert.equal(validate(['08:00', '12:00', '12:00', '23:00']).index, 2);
});
test('requires a complete, fixed-width set of four times', () => {
  for (const data of [null, [], valid.slice(1), [...valid, '23:30']]) assert.ok(validate(data));
  for (const time of ['', '8:00', '07:60', '24:00', '08:00:00']) {
    assert.equal(validate([time, ...valid.slice(1)]).index, 0);
  }
});
test('rejects a nested array masquerading as a time', () => {
  assert.ok(validate([['08:00'], ...valid.slice(1)]));
});
test('invalid edits leave the previous settings intact', () => {
  const data = new Map();
  const storage = {
    setItem: (k, v) => data.set(k, v),
    getItem: k => data.get(k) ?? null
  };
  assert.equal(load(storage), null);
  assert.equal(save(valid, storage), null);
  assert.ok(save(['08:00', '07:00', '18:00', '23:00'], storage));
  assert.deepEqual(load(storage), valid);
});
test('reports corrupted saved data and write failures', () => {
  assert.throws(() => load({ getItem: () => 'oops' }), SyntaxError);
  assert.throws(() => load({ getItem: () => '[]' }), /Некоректні/);
  assert.throws(() => save(valid, { setItem() { throw Error('quota'); } }), /quota/);
});
