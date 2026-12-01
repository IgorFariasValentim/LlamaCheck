const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { modelsDb } = require('../models.js');

const VALID_CATEGORIES = new Set(['lightweight', 'midweight', 'heavy']);

describe('LlamaCheck modelsDb catalog', () => {
  it('contains models with unique IDs', () => {
    assert.ok(Array.isArray(modelsDb) && modelsDb.length > 0);
    const ids = new Set();
    for (const model of modelsDb) {
      assert.ok(model.id && typeof model.id === 'string');
      assert.equal(ids.has(model.id), false, `Duplicate model id: ${model.id}`);
      ids.add(model.id);
    }
  });

  it('has valid categories and required hardware fields on every model', () => {
    for (const model of modelsDb) {
      assert.ok(model.name && model.publisher, `Missing name/publisher on ${model.id}`);
      assert.ok(
        VALID_CATEGORIES.has(model.category),
        `Invalid category "${model.category}" on ${model.id}`
      );
      assert.ok(model.paramSize > 0, `Invalid paramSize on ${model.id}`);
      assert.ok(model.minVram > 0 && model.minRam > 0, `Invalid RAM/VRAM on ${model.id}`);
      assert.match(model.ollamaCmd, /^ollama run /);
      assert.ok(model.quants && model.quants.Q4_K_M, `Missing Q4_K_M quant on ${model.id}`);
    }
  });
});
