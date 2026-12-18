'use strict';

const assert = require('node:assert/strict');
const { toObjectId } = require('./mongo');
const { safeJson } = require('./safe-json');

class FakeObjectId {
    constructor(value) {
        if (!/^[0-9a-f]{24}$/i.test(value)) throw new Error('invalid id');
        this.value = value;
    }
    toHexString() { return this.value; }
}

const hex = '0123456789abcdef01234567';
const existing = new FakeObjectId(hex);
assert.equal(toObjectId(existing, FakeObjectId), existing);
assert.equal(toObjectId(hex, FakeObjectId).toHexString(), hex);
assert.equal(toObjectId('invalid', FakeObjectId), null);
assert.equal(toObjectId({ toHexString: () => hex }, FakeObjectId), null);
assert.equal(toObjectId({ toHexString: () => hex }, FakeObjectId, { acceptObjectLike: true }).toHexString(), hex);
assert.equal(toObjectId({ toString: () => hex }, FakeObjectId, { coerce: true }).toHexString(), hex);
class ThrowingObjectId { constructor() { throw new Error('constructor failure'); } }
assert.throws(() => toObjectId(hex, ThrowingObjectId));
assert.equal(toObjectId(hex, ThrowingObjectId, { catchInvalid: true }), null);
assert.equal(safeJson({ text: '</script>' }), '{"text":"\\u003c/script>"}');
assert.equal(safeJson({ text: '&<>' }, { escapeHtml: true }), '{"text":"\\u0026\\u003c\\u003e"}');
assert.equal(safeJson(undefined, { nullishAsNull: true }), 'null');
console.log('Shared helper tests passed.');
