"use strict";

const assert = require('node:assert/strict');
const { describe, it } = require('node:test');

const generator = require('../lib').default;

const b = generator('block');

describe('module', function () {
  it('should generate element', function () {
    const element = b('element');

    assert.equal(element, 'block__element');
  });

  it('should generate element with modifier', function () {
    const element = b('element', { modifier: true });

    assert.equal(element, 'block__element block__element_modifier');
  });

  it('should generate element with modifier and value', function () {
    const element = b('element', { modifier: 'value' });

    assert.equal(element, 'block__element block__element_modifier_value');
  });

  it('should generate element with mixin', function () {
    const element = b('element', 'mixin');

    assert.equal(element, 'block__element mixin');
  });

  it('should generate element with mixins', function () {
    const element = b('element', ['mixin', 'nixim']);

    assert.equal(element, 'block__element mixin nixim');
  });

  it('should generate element with modifier and mixin', function () {
    const element = b('element', { modifier: 'value' }, 'mixin');

    assert.equal(element, 'block__element block__element_modifier_value mixin');
  });

  it('should generate element with modifier and mixins', function () {
    const element = b('element', { modifier: 'value' }, ['mixin', 'nixim']);

    assert.equal(element, 'block__element block__element_modifier_value mixin nixim');
  });
});
