'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { validate, load, save } = require('../src/boundaries.js');

// TC-007
test('should_accept_when_day_starts_at_midnight', () => {
  // Arrange
  const times = ['00:00', '00:01', '00:02', '23:59'];
  // Act
  const result = validate(times);
  // Assert
  assert.equal(result, null);
});

// TC-008
test('should_reject_when_hour_is_24', () => {
  // Arrange
  const times = ['08:00', '12:00', '18:00', '24:00'];
  // Act
  const result = validate(times);
  // Assert
  assert.equal(result.index, 3);
});

// TC-009
test('should_flag_morning_when_first_value_is_null', () => {
  // Arrange
  const times = [null, '12:00', '18:00', '23:00'];
  // Act
  const result = validate(times);
  // Assert
  assert.equal(result.index, 0);
});

// TC-010
test('should_flag_day_first_when_evening_is_also_invalid', () => {
  // Arrange
  const times = ['08:00', '07:00', '', '23:00'];
  // Act
  const result = validate(times);
  // Assert
  assert.equal(result.index, 1);
});

// TC-011
test('should_throw_syntax_error_when_json_is_truncated', () => {
  // Arrange
  const storage = { getItem: () => '["08:00"' };
  // Act
  const result = () => load(storage);
  // Assert
  assert.throws(result, SyntaxError);
});

// TC-012
test('should_surface_error_when_write_fails', () => {
  // Arrange
  const error = new Error('quota');
  const storage = { setItem: () => { throw error; } };
  const times = ['08:00', '12:00', '18:00', '23:00'];
  // Act
  const result = () => save(times, storage);
  // Assert
  assert.throws(result, actual => actual === error);
});

// TC-013
test('should_restore_times_when_saved_times_are_valid', () => {
  // Arrange
  const times = ['07:15', '12:30', '18:45', '22:55'];
  const storage = { getItem: () => JSON.stringify(times) };
  // Act
  const result = load(storage);
  // Assert
  assert.deepEqual(result, times);
});
