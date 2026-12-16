'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load, save } = require('../src/boundaries.js');

// TC-004
test('should_return_null_when_storage_is_empty', () => {
  // Arrange
  const storage = { getItem: () => null };
  // Act
  const result = load(storage);
  // Assert
  assert.equal(result, null);
});

// TC-005
test('should_preserve_values_when_settings_are_saved', () => {
  // Arrange
  const data = new Map();
  const storage = {
    getItem: key => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value)
  };
  const times = ['08:00', '12:00', '18:00', '23:00'];
  // Act
  save(times, storage);
  const result = load(storage);
  // Assert
  assert.deepEqual(result, times);
});

// TC-006
test('should_skip_write_when_times_are_unordered', () => {
  // Arrange
  let writes = 0;
  const storage = { setItem: () => { writes++; } };
  const times = ['08:00', '07:00', '18:00', '23:00'];
  // Act
  save(times, storage);
  // Assert
  assert.equal(writes, 0);
});
