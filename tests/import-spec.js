"use strict";

const assert = require('node:assert/strict');
const { describe, it } = require('node:test');

describe('import styles', function () {
  it('should work as a CommonJS function', function () {
    const block = require('..');

    assert.equal(block('button')(), 'button');
  });

  it('should keep the default property', function () {
    const block = require('..');

    assert.equal(block.default, block);
  });

  it('should work as a default import in an ES module', async function () {
    const { default: block } = await import('../lib/index.js');

    assert.equal(block('button')(), 'button');
  });
});
