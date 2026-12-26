"use strict";

const assert = require('node:assert/strict');
const { describe, it } = require('node:test');

const generator = require('../lib').default;

const b = generator('block');

describe('builder', function () {
  it('should exists in block', function () {
    assert.equal(typeof b.builder, 'function');

    const builder = b.builder();

    assert.equal(builder(), 'block');
  });

  it('should has more methods', function () {
    const builder = b.builder();

    ['state', 'is', 'has', 'mix'].forEach(name => assert.ok(name in builder, name));

    assert.equal(
      builder('icon').is({ 'loading': true }).mix('icon').toString(),
      'block__icon is-loading icon'
    );
  });
});
