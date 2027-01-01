export declare type ApiResponse<T> = {
    success: boolean;
    error?: string;
    error_18n?: string;
    result?: T;
};

export declare function base64ToArrayBuffer(base64: string): ArrayBuffer;

export declare type BugReport = {
    severity: BugSeverity;
    message: string;
};

export declare class BugReporter {
    #private;
    static addEventListener(type: string, callback: EventListenerOrEventListenerObject | null, options?: AddEventListenerOptions | boolean): void;
    static removeEventListener(type: string, callback: EventListenerOrEventListenerObject | null, options?: EventListenerOptions | boolean): void;
    static reportBug(severity: BugSeverity, message: string): void;
}

export declare type BugSeverity = 'info' | 'debug' | 'warning' | 'error';

export declare class Color {
    #private;
    constructor({ red, green, blue, alpha, hex }?: {
        red?: number | undefined;
        green?: number | undefined;
        blue?: number | undefined;
        alpha?: number | undefined;
        hex?: string | undefined;
    });
    setHue(hue: number): void;
    setSatLum(sat: number, lum: number): void;
    setHex(hex: string): void;
    getHex(): string;
    getHue(): number;
    getHsl(): [number, number, number];
    getRgba(): [number, number, number, number];
    setRgba(rgba: [number, number, number, number]): void;
    set red(red: number);
    get red(): number;
    set green(green: number);
    get green(): number;
    set blue(blue: number);
    get blue(): number;
    set alpha(alpha: number);
    get alpha(): number;
    getLuminance(): number;
}

export declare function debugMap(message: string, key: ErrorValue, value?: ErrorValue): void;

export declare function debugOnce(message: string, payload?: any, max?: number): void;

export declare function debugSet(message: string, value: ErrorValue): void;

export declare function errorMap(message: string, key: ErrorValue, value?: ErrorValue): void;

export declare function errorOnce(message: string, payload?: any, max?: number): void;

export declare function errorSet(message: string, value: ErrorValue): void;

declare interface ErrorValue {
}

export declare function fetchApi<T>(host: string, action: string, version: number, params?: object): Promise<{
    requestId: string;
    response: ApiResponse<T>;
}>;

/**
 * Get the file content as a base64 string.
 * @param file The file
 * @returns A promise that resolve to a string or null
 */
export declare const fileToBase64: (file: File) => Promise<string | null>;

/**
 * Create an image from a file.
 * @param file The file containing an image.
 * @returns A promise that fulfills to a decoded image or null
 */
export declare function fileToImage(file: File): Promise<HTMLImageElement | null>;

/**
 * An utility class that either count frames per second or quantity per second, averaging the last N samples
 */
export declare class FpsCounter {
    #private;
    /**
     * Constructor
     * @param sampleSize The max number of samples to consider. Default to 10.
     */
    constructor(sampleSize?: number);
    /**
     * Add a new frame.
     * @param currentTime An optional time, in milliseconds. Default to performance.now().
     */
    addFrame(currentTime?: number): void;
    /**
     * Get the average fps over the last N samples.
     * @returns The averaged fps
     */
    getFps(): number;
    /**
     * Add quantity. Do not mix up addFrame and addQuantity, use a different counter.
     * @param quantity The quantity to add, for instance an amount of rays.
     * @param currentTime An optional time, in milliseconds. Default to performance.now().
     */
    addQuantity(quantity: number, currentTime?: number): void;
    /**
     * Get the average quantity per second over the last N samples.
     * @returns The averaged quantity per second.
     */
    getSpeed(): number;
}

export declare function infoMap(message: string, key: ErrorValue, value?: ErrorValue): void;

export declare function infoOnce(message: string, payload?: any, max?: number): void;

export declare function infoSet(message: string, value: ErrorValue): void;

/**
 * Check is an http status code is a successful response
 * @param status Http status code
 * @returns True if the code in the {200..299} range, false otherwise
 */
export declare function isHTTPSuccess(status: number): boolean;

/**
 * Joins path segments.  Preserves initial "/" and resolves ".." and "."
 * Does not support using ".." to go above/outside the root.
 * This means that join("foo", "../../bar") will not resolve to "../bar"
 *
 * @see https://gist.github.com/creationix/7435851
 *
 * @param segments The path segments to join
 * @returns The joined path
 */
export declare function joinPath(...segments: string[]): string;

export declare function logMap(message: string, key: ErrorValue, value?: ErrorValue): void;

export declare function logOnce(message: string, payload?: any, max?: number): void;

export declare function logSet(message: string, value: ErrorValue): void;

/**
 * Map2 holds a key-key-value triplet using an underlying Map
 * Any value can be used as either keys or value
 */
export declare class Map2<K1, K2, V> {
    #private;
    constructor(source?: Map2<K1, K2, V>);
    clear(): void;
    delete(key1: K1, key2: K2): boolean;
    forEach(callbackfn: (value: V, key1: K1, key2: K2, map: Map2<K1, K2, V>) => void, thisArg?: unknown): void;
    get(key1: K1, key2: K2): V | undefined;
    getMap(): Map<K1, Map<K2, V>>;
    getSubMap(key1: K1): Map<K2, V> | undefined;
    has(key1: K1, key2: K2): boolean;
    set(key1: K1, key2: K2, value: V): this;
    get size(): number;
    [Symbol.iterator]: () => Map2Iterator<[K1, K2, V]>;
    entries(): Map2Iterator<[K1, K2, V]>;
}

export declare interface Map2Iterator<T> extends IteratorObject<T, BuiltinIteratorReturn, unknown> {
    [Symbol.iterator](): Map2Iterator<T>;
}

/**
 * Map3 holds a key-key-key-value quadruplet using an underlying Map
 * Any value can be used as either keys or value
 */
export declare class Map3<K1, K2, K3, V> {
    #private;
    constructor(source?: Map3<K1, K2, K3, V>);
    clear(): void;
    delete(key1: K1, key2: K2, key3: K3): boolean;
    forEach(callbackfn: (value: V, key1: K1, key2: K2, key3: K3, map: Map3<K1, K2, K3, V>) => void, thisArg?: unknown): void;
    get(key1: K1, key2: K2, key3: K3): V | undefined;
    getMap(): Map<K1, Map<K2, Map<K3, V>>>;
    getSubMap(key1: K1): Map<K2, Map<K3, V>> | undefined;
    getSubMap2(key1: K1, key2: K2): Map<K3, V> | undefined;
    has(key1: K1, key2: K2, key3: K3): boolean;
    set(key1: K1, key2: K2, key3: K3, value: V): this;
    get size(): number;
    [Symbol.iterator]: () => Map3Iterator<[K1, K2, K3, V]>;
    entries(): Map3Iterator<[K1, K2, K3, V]>;
}

export declare interface Map3Iterator<T> extends IteratorObject<T, BuiltinIteratorReturn, unknown> {
    [Symbol.iterator](): Map3Iterator<T>;
}

export declare type MyEventListener<E extends Event = Event> = (evt: E) => void;

export declare interface MyEventListenerObject<E extends Event = Event> {
    handleEvent(object: E): void;
}

export declare type MyEventListenerOrEventListenerObject<E extends Event = Event> = MyEventListener<E> | MyEventListenerObject<E>;

/**
 * The purpose of this class is to circumvent the bug below
 * Extend MyEventTarget instead of EventTarget
 * https://bugzilla.mozilla.org/show_bug.cgi?id=1473306
 */
export declare class MyEventTarget<T extends string = string, E extends Event = Event> {
    #private;
    addEventListener(type: T, callback: MyEventListenerOrEventListenerObject<E> | null, options?: AddEventListenerOptions | boolean): void;
    dispatchEvent(event: E): boolean;
    removeEventListener(type: T, callback: MyEventListenerOrEventListenerObject<E> | null, options?: EventListenerOptions | boolean): void;
    getEventTarget(): EventTarget;
}

export declare function once(this: unknown, fn: Function, context?: Function): () => unknown;

export declare class Queue<T> {
    #private;
    constructor(values: T[]);
    enqueue(value: T): void;
    dequeue(): T | null;
}

/**
 * Get the file content as string.
 * @param file The file
 * @returns A promise that resolve to a string or null
 */
export declare const readFileAsText: (file: File) => Promise<string | null>;

/**
 * Set2 holds a key-key pair using an underlying Set
 * Any value can be used as either keys
 */
export declare class Set2<K1, K2> {
    #private;
    clear(): void;
    delete(key1: K1, key2: K2): boolean;
    forEach(callbackfn: (key1: K1, key2: K2, map: Set2<K1, K2>) => void, thisArg?: unknown): void;
    getMap(): Map<K1, Set<K2>>;
    getSubSet(key1: K1): Set<K2> | undefined;
    has(key1: K1, key2: K2): boolean;
    add(key1: K1, key2: K2): this;
    get size(): number;
    [Symbol.iterator]: () => Set2Iterator<[K1, K2]>;
}

declare interface Set2Iterator<T> extends IteratorObject<T, BuiltinIteratorReturn, unknown> {
    [Symbol.iterator](): Set2Iterator<T>;
}

/**
 * Set3 holds a key-key-key tuple using underlying Maps / Set
 * Any value can be used as either keys
 */
export declare class Set3<K1, K2, K3> {
    #private;
    clear(): void;
    delete(key1: K1, key2: K2, key3: K3): boolean;
    forEach(callbackfn: (key1: K1, key2: K2, key3: K3, set: Set3<K1, K2, K3>) => void, thisArg?: unknown): void;
    getMap(): Map<K1, Map<K2, Set<K3>>>;
    getSubSet(key1: K1, key2: K2): Set<K3> | undefined;
    has(key1: K1, key2: K2, key3: K3): boolean;
    add(key1: K1, key2: K2, key3: K3): this;
    get size(): number;
    [Symbol.iterator]: () => Set3Iterator<[K1, K2, K3]>;
    entries(): Set3Iterator<[K1, K2, K3]>;
}

declare interface Set3Iterator<T> extends IteratorObject<T, BuiltinIteratorReturn, unknown> {
    [Symbol.iterator](): Set3Iterator<T>;
}

export declare function setTimeoutPromise(timeout: number, signal?: AbortSignal): Promise<void>;

/**
 * Static version of MyEventTarget
 */
export declare class StaticEventTarget {
    static readonly eventTarget: EventTarget;
    static addEventListener(type: string, callback: EventListenerOrEventListenerObject | null, options?: AddEventListenerOptions | boolean): void;
    static dispatchEvent(event: Event): boolean;
    static removeEventListener(type: string, callback: EventListenerOrEventListenerObject | null, options?: EventListenerOptions | boolean): void;
}

export declare function toHumanReadable(input: number, precision?: number): string;

export declare function warnMap(message: string, key: ErrorValue, value?: ErrorValue): void;

export declare function warnOnce(message: string, payload?: any, max?: number): void;

export declare function warnSet(message: string, value: ErrorValue): void;

export { }
