'use strict';

/** Convert Hydro route/body values to Mongo ObjectIds without throwing. */
function toObjectId(value, ObjectId, options) {
    const opts = options || {};
    if (value == null) return null;
    if (value instanceof ObjectId) return value;
    if (opts.acceptObjectLike && typeof value === 'object'
        && typeof value.toHexString === 'function') return value;
    if (!opts.coerce && typeof value !== 'string') return null;

    const text = opts.coerce ? String(value) : value;
    if (!/^[0-9a-f]{24}$/i.test(text)) return null;
    if (!opts.catchInvalid) return new ObjectId(text);
    try {
        return new ObjectId(text);
    } catch {
        return null;
    }
}

module.exports = { toObjectId };
