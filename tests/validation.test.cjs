'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { validate } = require('../src/boundaries.js');

// TC-001
test('should_accept_when_times_are_ordered', () => {
  // Arrange
  const times = ['08:00', '12:00', '18:00', '23:00'];
  // Act
  const result = validate(times);
  // Assert
  assert.equal(result, null);
});

// TC-002
test('should_flag_day_when_day_precedes_morning', () => {
  // Arrange
  const times = ['08:00', '07:00', '18:00', '23:00'];
  // Act
  const result = validate(times);
  // Assert
  assert.equal(result.index, 1);
});

// TC-003
test('should_flag_evening_when_two_boundaries_match', () => {
  // Arrange
  const times = ['08:00', '12:00', '12:00', '23:00'];
  // Act
  const result = validate(times);
  // Assert
  assert.equal(result.index, 2);
});
