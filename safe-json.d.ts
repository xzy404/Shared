export interface SafeJsonOptions {
    /** Match handlers that serialize null/undefined as JSON null. */
    nullishAsNull?: boolean;
    /** Also escape `>` and `&` for HTML-safe script embedding. */
    escapeHtml?: boolean;
}

export function safeJson(value: unknown, options?: SafeJsonOptions): string;
