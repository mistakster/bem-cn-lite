"use strict";

const assert = require('node:assert/strict');
const { describe, it } = require('node:test');

const generator = require('../lib').default;

describe('config', function () {
  const config = {
    ns: 'ns-',
    el: '~~',
    mod: '--',
    modValue: '-'
  };

  it('should set custom settings', function () {
    generator.setup(config);

    const b = generator('block');

    assert.equal(b(), 'ns-block');

    assert.equal(b({ mod: 'value' }), 'ns-block ns-block--mod-value');

    assert.equal(b({ mod: true }), 'ns-block ns-block--mod');

    assert.equal(b(null, 'mix'), 'ns-block mix');

    assert.equal(b('element'), 'ns-block~~element');

    assert.equal(b('element', { mod: 'value' }), 'ns-block~~element ns-block~~element--mod-value');

    assert.equal(b('element', { mod: true }), 'ns-block~~element ns-block~~element--mod');

    assert.equal(b('element', 'mix'), 'ns-block~~element mix');

    generator.reset();
  });

  it('should reset custom settings', function () {
    generator.setup(config);

    generator.reset();

    const b = generator('block');

    assert.equal(b(), 'block');

    assert.equal(b({ mod: 'value' }), 'block block_mod_value');

    assert.equal(b({ mod: true }), 'block block_mod');

    assert.equal(b(null, 'mix'), 'block mix');

    assert.equal(b('element'), 'block__element');

    assert.equal(b('element', { mod: 'value' }), 'block__element block__element_mod_value');

    assert.equal(b('element', { mod: true }), 'block__element block__element_mod');

    assert.equal(b('element', 'mix'), 'block__element mix');
  });
});
