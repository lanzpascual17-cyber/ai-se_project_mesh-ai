type CacheEntry = { 
    value: unknown,
    expiresAt: number,
};

const cache = new Map<string, CacheEntry>();

export const getCacheValue = (key: string) => {
    const entry = cache.get(key);
    if(!entry) {
        return null;
    }
    if(entry.expiresAt <= Date.now()) {
        cache.delete(key);   
        return null;
    }

    return entry.value;
};

export const setCacheValue = (key: string, value: unknown, ttlMs: number) => {
    cache.set(key, {
        value: value,
        expiresAt: Date.now() + ttlMs,
    })
}

export const deleteCacheValue = (key: string) => {
    cache.delete(key);
}