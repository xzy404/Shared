'use strict';

/** Serialize data for inline scripts, preserving each caller's existing escaping policy. */
function safeJson(value, options) {
    const opts = options || {};
    const input = opts.nullishAsNull && value == null ? null : value;
    let json = JSON.stringify(input);
    json = json.replace(/</g, '\\u003c');
    if (opts.escapeHtml) {
        json = json.replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
    }
    return json.replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
}

module.exports = { safeJson };
