"use strict";

const assert = require('node:assert/strict');
const { describe, it } = require('node:test');

const generator = require('../lib').default;

const b = generator('block');

describe('module', function () {
  it('should generate block', function () {
    const block = b();

    assert.equal(block, 'block');
  });

  it('should generate block with modifier', function () {
    const block = b({ modifier: true });

    assert.equal(block, 'block block_modifier');
  });

  it('should generate block with modifier and value', function () {
    const block = b({ modifier: 'value' });

    assert.equal(block, 'block block_modifier_value');
  });

  it('should generate block with mixin', function () {
    const block = b(null, 'mixin');

    assert.equal(block, 'block mixin');
  });

  it('should generate block with multiple mixins', function () {
    const block = b(null, ['mixin', 'nixim']);

    assert.equal(block, 'block mixin nixim');
  });

  it('should generate block with mixin if an empty object is provided as modifiers', function () {
    const block = b({}, 'mixin');

    assert.equal(block, 'block mixin');
  });

  it('should generate block with multiple mixins if an empty object is provided as modifiers', function () {
    const block = b({}, ['mixin', 'nixim']);

    assert.equal(block, 'block mixin nixim');
  });

  it('should generate block with modifier and mixin', function () {
    const block = b({ modifier: 'value' }, 'mixin');

    assert.equal(block, 'block block_modifier_value mixin');
  });

  it('should generate block with modifier and mixins', function () {
    const block = b({ modifier: 'value' }, ['mixin', 'nixim']);

    assert.equal(block, 'block block_modifier_value mixin nixim');
  });
});
