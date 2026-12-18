export interface ObjectIdOptions {
    /** Match callers that validate String(value), rather than requiring a string. */
    coerce?: boolean;
    /** Accept compatible BSON ObjectIds from another driver copy. */
    acceptObjectLike?: boolean;
    /** Return null instead of propagating constructor errors. */
    catchInvalid?: boolean;
}

export function toObjectId<T>(
    value: unknown,
    ObjectId: new (value?: string) => T,
    options?: ObjectIdOptions,
): T | null;
