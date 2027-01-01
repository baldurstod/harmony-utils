function rgbToHsl(r, g, b) {
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s;
    const l = (max + min) / 2;
    if (max == min) {
        h = s = 0; // achromatic
    }
    else {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
            case r:
                h = (g - b) / d + (g < b ? 6 : 0);
                break;
            case g:
                h = (b - r) / d + 2;
                break;
            case b:
                h = (r - g) / d + 4;
                break;
        }
        h /= 6;
    }
    return [h, s, l];
}
function hslToRgb(h, s, l) {
    let r, g, b;
    if (s == 0) {
        r = g = b = l; // achromatic
    }
    else {
        function hue2rgb(p, q, t) {
            if (t < 0)
                t += 1;
            if (t > 1)
                t -= 1;
            if (t < 1 / 6)
                return p + (q - p) * 6 * t;
            if (t < 1 / 2)
                return q;
            if (t < 2 / 3)
                return p + (q - p) * (2 / 3 - t) * 6;
            return p;
        }
        const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
        const p = 2 * l - q;
        r = hue2rgb(p, q, h + 1 / 3);
        g = hue2rgb(p, q, h);
        b = hue2rgb(p, q, h - 1 / 3);
    }
    return [r, g, b];
}
class Color {
    #rgba;
    constructor({ red = 0, green = 0, blue = 0, alpha = 1, hex = '' } = {}) {
        this.#rgba = [red, green, blue, alpha];
        if (hex) {
            this.setHex(hex);
        }
    }
    setHue(hue) {
        const hsl = rgbToHsl(this.#rgba[0], this.#rgba[1], this.#rgba[2]);
        const rgb = hslToRgb(hue, hsl[1], hsl[2]);
        this.#rgba[0] = rgb[0];
        this.#rgba[1] = rgb[1];
        this.#rgba[2] = rgb[2];
    }
    setSatLum(sat, lum) {
        const hsl = rgbToHsl(this.#rgba[0], this.#rgba[1], this.#rgba[2]);
        const rgb = hslToRgb(hsl[0], sat, lum);
        this.#rgba[0] = rgb[0];
        this.#rgba[1] = rgb[1];
        this.#rgba[2] = rgb[2];
    }
    setHex(hex) {
        hex = (hex.startsWith('#') ? hex.slice(1) : hex)
            .replace(/^(\w{3})$/, '$1F') //987      -> 987F
            .replace(/^(\w)(\w)(\w)(\w)$/, '$1$1$2$2$3$3$4$4') //9876     -> 99887766
            .replace(/^(\w{6})$/, '$1FF'); //987654   -> 987654FF
        if (!hex.match(/^([0-9a-fA-F]{8})$/)) {
            throw new Error('Unknown hex color; ' + hex);
        }
        const rgba = hex
            .match(/^(\w\w)(\w\w)(\w\w)(\w\w)$/)?.slice(1) //98765432 -> 98 76 54 32
            .map(x => parseInt(x, 16)); //Hex to decimal
        if (rgba) {
            this.#rgba[0] = rgba[0] / 255;
            this.#rgba[1] = rgba[1] / 255;
            this.#rgba[2] = rgba[2] / 255;
            this.#rgba[3] = rgba[3] / 255;
        }
    }
    getHex() {
        const hex = this.#rgba.map(x => Math.round(x * 255).toString(16));
        return '#' + hex.map(x => x.padStart(2, '0')).join('');
    }
    getHue() {
        return rgbToHsl(this.#rgba[0], this.#rgba[1], this.#rgba[2])[0];
    }
    getHsl() {
        return rgbToHsl(this.#rgba[0], this.#rgba[1], this.#rgba[2]);
    }
    getRgba() {
        return this.#rgba;
    }
    setRgba(rgba) {
        this.#rgba[0] = rgba[0];
        this.#rgba[1] = rgba[1];
        this.#rgba[2] = rgba[2];
        this.#rgba[3] = rgba[3];
    }
    set red(red) {
        this.#rgba[0] = red;
    }
    get red() {
        return this.#rgba[0];
    }
    set green(green) {
        this.#rgba[1] = green;
    }
    get green() {
        return this.#rgba[1];
    }
    set blue(blue) {
        this.#rgba[2] = blue;
    }
    get blue() {
        return this.#rgba[2];
    }
    set alpha(alpha) {
        this.#rgba[3] = alpha;
    }
    get alpha() {
        return this.#rgba[3];
    }
    getLuminance() {
        return 0.2126 * this.#rgba[0] + 0.7152 * this.#rgba[1] + 0.0722 * this.#rgba[2];
    }
}

/**
 * Map2 holds a key-key-value triplet using an underlying Map
 * Any value can be used as either keys or value
 */
class Map2 {
    #map = new Map();
    constructor(source) {
        if (source) {
            for (const [k, v] of source.#map) {
                this.#map.set(k, new Map(v));
            }
        }
    }
    clear() {
        this.#map.clear();
    }
    delete(key1, key2) {
        return this.#map.get(key1)?.delete(key2) ?? false;
    }
    forEach(callbackfn, thisArg) {
        this.#map.forEach((value, key1) => {
            value.forEach((value, key2) => callbackfn.call(thisArg, value, key1, key2, this));
        });
    }
    get(key1, key2) {
        return this.#map.get(key1)?.get(key2);
    }
    getMap() {
        return this.#map;
    }
    getSubMap(key1) {
        return this.#map.get(key1);
    }
    has(key1, key2) {
        return this.#map.get(key1)?.has(key2) ?? false;
    }
    set(key1, key2, value) {
        if (!this.#map.has(key1)) {
            this.#map.set(key1, new Map());
        }
        this.#map.get(key1).set(key2, value);
        return this;
    }
    get size() {
        let size = 0;
        for (const [, m] of this.#map) {
            size += m.size;
        }
        return size;
    }
    [Symbol.iterator] = () => {
        return this.entries();
    };
    entries() {
        const iterator1 = this.#map.entries();
        let iterator2 = null;
        let current1;
        const next = () => {
            if (iterator2 == null) {
                current1 = iterator1.next();
                if (current1.done) {
                    return { done: true };
                }
                iterator2 = current1.value[1].entries();
            }
            const current2 = iterator2.next();
            if (current2.done) {
                iterator2 = null;
                return next();
            }
            return { value: [current1.value[0], current2.value[0], current2.value[1]], done: false };
        };
        return {
            next,
            [Symbol.iterator]() {
                return this;
            },
        };
    }
}

let messages;
let messagesSet;
let messagesMap;
function messageOnce(level, message, payload, max) {
    if (!messages) {
        messages = new Map2();
    }
    if (!messages.has(level, message)) {
        messages.set(level, message, 0);
    }
    const newCount = messages.get(level, message) + 1;
    messages.set(level, message, newCount);
    if (newCount <= max) {
        if (payload !== undefined) {
            console[level](message, payload);
        }
        else {
            console[level](message);
        }
    }
}
function errorOnce(message, payload = {}, max = 1) {
    messageOnce('error', message, payload, max);
}
function warnOnce(message, payload = {}, max = 1) {
    messageOnce('warn', message, payload, max);
}
function debugOnce(message, payload = {}, max = 1) {
    messageOnce('debug', message, payload, max);
}
function logOnce(message, payload = {}, max = 1) {
    messageOnce('log', message, payload, max);
}
function infoOnce(message, payload = {}, max = 1) {
    messageOnce('info', message, payload, max);
}
function messageSet(level, message, value) {
    if (!messagesSet) {
        messagesSet = new Map2();
    }
    let s = messagesSet.get(level, message);
    if (!s) {
        s = new Set();
        messagesSet.set(level, message, s);
        s.add(value);
        console[level](message, s);
    }
    else {
        s.add(value);
    }
}
function errorSet(message, value) {
    messageSet('error', message, value);
}
function warnSet(message, value) {
    messageSet('warn', message, value);
}
function debugSet(message, value) {
    messageSet('debug', message, value);
}
function logSet(message, value) {
    messageSet('log', message, value);
}
function infoSet(message, value) {
    messageSet('info', message, value);
}
function messageMap(level, message, key, value) {
    if (!messagesMap) {
        messagesMap = new Map2();
    }
    let s = messagesMap.get(level, message);
    if (!s) {
        s = new Map();
        messagesMap.set(level, message, s);
        s.set(key, value);
        console[level](message, s);
    }
    else {
        s.set(key, value);
    }
}
function errorMap(message, key, value) {
    messageMap('error', message, key, value);
}
function warnMap(message, key, value) {
    messageMap('warn', message, key, value);
}
function debugMap(message, key, value) {
    messageMap('debug', message, key, value);
}
function logMap(message, key, value) {
    messageMap('log', message, key, value);
}
function infoMap(message, key, value) {
    messageMap('info', message, key, value);
}

async function fetchApi(host, action, version, params = {}) {
    const requestId = crypto.randomUUID();
    const response = await fetch(new URL('/api', host), {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-Request-ID': requestId,
        },
        body: JSON.stringify({
            action: action,
            version: version,
            params: params,
        }),
    });
    return { requestId: requestId, response: await response.json() };
}

/**
 * Map3 holds a key-key-key-value quadruplet using an underlying Map
 * Any value can be used as either keys or value
 */
class Map3 {
    #map = new Map();
    constructor(source) {
        if (source) {
            for (const [k1, v1] of source.#map) {
                const m1 = new Map();
                this.#map.set(k1, m1);
                for (const [k2, v2] of v1) {
                    m1.set(k2, new Map(v2));
                }
            }
        }
    }
    clear() {
        this.#map.clear();
    }
    delete(key1, key2, key3) {
        return this.#map.get(key1)?.get(key2)?.delete(key3) ?? false;
    }
    forEach(callbackfn, thisArg) {
        this.#map.forEach((value, key1) => {
            value.forEach((value, key2) => {
                value.forEach((value, key3) => {
                    callbackfn.call(thisArg, value, key1, key2, key3, this);
                });
            });
        });
    }
    get(key1, key2, key3) {
        return this.#map.get(key1)?.get(key2)?.get(key3);
    }
    getMap() {
        return this.#map;
    }
    getSubMap(key1) {
        return this.#map.get(key1);
    }
    getSubMap2(key1, key2) {
        return this.#map.get(key1)?.get(key2);
    }
    has(key1, key2, key3) {
        return this.#map.get(key1)?.get(key2)?.has(key3) ?? false;
    }
    set(key1, key2, key3, value) {
        let k1 = this.#map.get(key1);
        if (k1 === undefined) {
            k1 = new Map();
            this.#map.set(key1, k1);
        }
        let k2 = k1.get(key2);
        if (k2 === undefined) {
            k2 = new Map();
            k1.set(key2, k2);
        }
        k2.set(key3, value);
        return this;
    }
    get size() {
        let size = 0;
        for (const [, m1] of this.#map) {
            for (const [, m2] of m1) {
                size += m2.size;
            }
        }
        return size;
    }
    [Symbol.iterator] = () => {
        return this.entries();
    };
    entries() {
        const iterator1 = this.#map.entries();
        let iterator2 = null;
        let iterator3 = null;
        let current1;
        let current2;
        const next = () => {
            if (iterator2 == null) {
                current1 = iterator1.next();
                if (current1.done) {
                    return { done: true };
                }
                iterator2 = current1.value[1].entries();
            }
            if (iterator3 == null) {
                current2 = iterator2.next();
                if (current2.done) {
                    iterator2 = null;
                    return next();
                }
                iterator3 = current2.value[1].entries();
            }
            const current3 = iterator3.next();
            if (current3.done) {
                iterator3 = null;
                return next();
            }
            return { value: [current1.value[0], current2.value[0], current3.value[0], current3.value[1]], done: false };
        };
        return {
            next,
            [Symbol.iterator]() {
                return this;
            },
        };
    }
}

function base64ToArrayBuffer(base64) {
    const binaryString = atob(base64);
    const bytes = new Uint8Array(binaryString.length);
    for (var i = 0; i < binaryString.length; i++) {
        bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes.buffer;
}

/**
 * Set2 holds a key-key pair using an underlying Set
 * Any value can be used as either keys
 */
class Set2 {
    #map = new Map();
    clear() {
        this.#map.clear();
    }
    delete(key1, key2) {
        return this.#map.get(key1)?.delete(key2) ?? false;
    }
    forEach(callbackfn, thisArg) {
        this.#map.forEach((value, key1) => {
            value.forEach((key2) => callbackfn.call(thisArg, key1, key2, this));
        });
    }
    getMap() {
        return this.#map;
    }
    getSubSet(key1) {
        return this.#map.get(key1);
    }
    has(key1, key2) {
        return this.#map.get(key1)?.has(key2) ?? false;
    }
    add(key1, key2) {
        if (!this.#map.has(key1)) {
            this.#map.set(key1, new Set());
        }
        this.#map.get(key1).add(key2);
        return this;
    }
    get size() {
        let size = 0;
        for (const [, m] of this.#map) {
            size += m.size;
        }
        return size;
    }
    [Symbol.iterator] = () => {
        const iterator1 = this.#map.entries();
        let iterator2 = null;
        let current1;
        const next = () => {
            if (iterator2 == null) {
                current1 = iterator1.next();
                if (current1.done) {
                    return { done: true };
                }
                iterator2 = current1.value[1].keys();
            }
            const current2 = iterator2.next();
            if (current2.done) {
                iterator2 = null;
                return next();
            }
            return { value: [current1.value[0], current2.value], done: false };
        };
        return {
            next: next,
            [Symbol.iterator]() {
                return this;
            },
        };
    };
}

class BugReporter {
    static #eventTarget = new EventTarget();
    static #dispatched = new Set2();
    static addEventListener(type, callback, options) {
        this.#eventTarget.addEventListener(type, callback, options);
    }
    static removeEventListener(type, callback, options) {
        this.#eventTarget.removeEventListener(type, callback, options);
    }
    static reportBug(severity, message) {
        if (this.#dispatched.has(severity, message)) {
            return;
        }
        this.#dispatched.add(severity, message);
        this.#eventTarget.dispatchEvent(new CustomEvent('report', {
            detail: {
                severity,
                message,
            },
        }));
    }
}

/**
 * Get the file content as a base64 string.
 * @param file The file
 * @returns A promise that resolve to a string or null
 */
const fileToBase64 = (file) => new Promise(resolve => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => resolve(null);
});
/**
 * Get the file content as string.
 * @param file The file
 * @returns A promise that resolve to a string or null
 */
const readFileAsText = (file) => new Promise(resolve => {
    const reader = new FileReader();
    reader.readAsText(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => resolve(null);
});

/**
 * An utility class that either count frames per second or quantity per second, averaging the last N samples
 */
class FpsCounter {
    #sampleSize;
    #samples = [];
    #samples2 = [];
    #lastFrameTime = 0;
    /**
     * Constructor
     * @param sampleSize The max number of samples to consider. Default to 10.
     */
    constructor(sampleSize = 10) {
        this.#sampleSize = sampleSize;
    }
    /**
     * Add a new frame.
     * @param currentTime An optional time, in milliseconds. Default to performance.now().
     */
    addFrame(currentTime = performance.now()) {
        const deltaTime = (currentTime - this.#lastFrameTime) / 1000;
        this.#lastFrameTime = currentTime;
        this.#samples.push(deltaTime);
        if (this.#samples.length > this.#sampleSize) {
            this.#samples.shift();
        }
    }
    /**
     * Get the average fps over the last N samples.
     * @returns The averaged fps
     */
    getFps() {
        const avgDeltaTime = this.#samples.reduce((sum, dt) => sum + dt, 0) / this.#samples.length;
        if (avgDeltaTime === 0 || Number.isNaN(avgDeltaTime)) {
            return 0;
        }
        return Math.round(1 / avgDeltaTime);
    }
    /**
     * Add quantity. Do not mix up addFrame and addQuantity, use a different counter.
     * @param quantity The quantity to add, for instance an amount of rays.
     * @param currentTime An optional time, in milliseconds. Default to performance.now().
     */
    addQuantity(quantity, currentTime = performance.now()) {
        const deltaTime = (currentTime - this.#lastFrameTime) / 1000;
        this.#lastFrameTime = currentTime;
        this.#samples.push(deltaTime);
        this.#samples2.push(quantity);
        if (this.#samples.length > this.#sampleSize) {
            this.#samples.shift();
            this.#samples2.shift();
        }
    }
    /**
     * Get the average quantity per second over the last N samples.
     * @returns The averaged quantity per second.
     */
    getSpeed() {
        const len = this.#samples.length;
        const avgDeltaTime = this.#samples.reduce((sum, dt) => sum + dt, 0) / len;
        const sum = this.#samples2.reduce((sum, qty) => sum + qty, 0) / len;
        if (avgDeltaTime === 0 || Number.isNaN(avgDeltaTime)) {
            return 0;
        }
        return Math.round(sum / avgDeltaTime);
    }
}

/**
 * Check is an http status code is a successful response
 * @param status Http status code
 * @returns True if the code in the {200..299} range, false otherwise
 */
function isHTTPSuccess(status) {
    return status >= 200 && status < 300;
}

/**
 * Create an image from a file.
 * @param file The file containing an image.
 * @returns A promise that fulfills to a decoded image or null
 */
function fileToImage(file) {
    const reader = new FileReader();
    let promiseResolve;
    const promise = new Promise((resolve) => {
        promiseResolve = resolve;
    });
    reader.onload = () => {
        const image = new Image();
        image.src = reader.result;
        image.decode()
            .then(() => promiseResolve(image))
            .catch(() => promiseResolve(null));
    };
    reader.readAsDataURL(file);
    return promise;
}

/**
 * The purpose of this class is to circumvent the bug below
 * Extend MyEventTarget instead of EventTarget
 * https://bugzilla.mozilla.org/show_bug.cgi?id=1473306
 */
class MyEventTarget {
    #eventTarget = new EventTarget();
    addEventListener(type, callback, options) {
        this.#eventTarget.addEventListener(type, callback, options);
    }
    dispatchEvent(event) {
        return this.#eventTarget.dispatchEvent(event);
    }
    removeEventListener(type, callback, options) {
        this.#eventTarget.removeEventListener(type, callback, options);
    }
    getEventTarget() {
        return this.#eventTarget;
    }
}

const prefixes = [
    [1000000000000000000, 'E'],
    [1000000000000000, 'P'],
    [1000000000000, 'T'],
    [1000000000, 'G'],
    [1000000, 'M'],
    [1000, 'k'],
    /*
    [1, ''],
    [0.001, 'm'],
    [0.000001, 'µ'],
    [0.000000001, 'n'],
    */
];
function toHumanReadable(input, precision = 0) {
    let symbol = '';
    let value = input;
    const dec = Math.pow(10, Math.round(Math.max(precision, 0)));
    for (const [prefix, s] of prefixes) {
        if (input > prefix) {
            symbol = s;
            if (dec === 1) {
                value = Math.round(value / prefix);
            }
            else {
                value = Math.round(value / (prefix / dec)) / dec;
            }
            break;
        }
    }
    if (symbol) {
        return `${value} ${symbol}`;
    }
    return String(input);
}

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
function joinPath(...segments) {
    // Split the inputs into a list of path commands.
    let parts = [];
    for (const segment of segments) {
        parts = parts.concat(segment.split("/"));
    }
    // Interpret the path commands to get the new resolved path.
    const newParts = [];
    for (const part of parts) {
        // Remove leading and trailing slashes
        // Also remove "." segments
        if (!part || part === ".") {
            continue;
        }
        // Interpret ".." to pop the last segment
        if (part === "..") {
            newParts.pop();
        }
        else {
            // Push new path segments.
            newParts.push(part);
        }
    }
    // Preserve the initial slash if there was one.
    if (parts[0] === "") {
        newParts.unshift("");
    }
    // Turn back into a single string path.
    return newParts.join("/") || (newParts.length ? "/" : ".");
}

class Item {
    data;
    next = null;
    constructor(data) {
        this.data = data;
    }
}
class Queue {
    #first = null;
    #last = null;
    constructor(values) {
        for (const value of values) {
            this.enqueue(value);
        }
    }
    enqueue(value) {
        const item = new Item(value);
        if (!this.#first) {
            this.#first = item;
        }
        if (this.#last) {
            this.#last.next = item;
        }
        this.#last = item;
    }
    dequeue() {
        const item = this.#first;
        if (item) {
            this.#first = item.next;
            if (item == this.#last) {
                this.#last = null;
            }
            return item.data;
        }
        return null;
    }
}

/**
 * Static version of MyEventTarget
 */
class StaticEventTarget {
    static eventTarget = new EventTarget();
    static addEventListener(type, callback, options) {
        this.eventTarget.addEventListener(type, callback, options);
    }
    static dispatchEvent(event) {
        return this.eventTarget.dispatchEvent(event);
    }
    static removeEventListener(type, callback, options) {
        this.eventTarget.removeEventListener(type, callback, options);
    }
}

/* eslint-disable @typescript-eslint/no-unsafe-function-type */
function once(fn, context) {
    let result;
    let fn2 = fn;
    return (...args) => {
        if (fn2) {
            result = fn2.apply(context ?? this, args);
            fn2 = null;
        }
        return result;
    };
}

/**
 * Set3 holds a key-key-key tuple using underlying Maps / Set
 * Any value can be used as either keys
 */
class Set3 {
    #map = new Map();
    clear() {
        this.#map.clear();
    }
    delete(key1, key2, key3) {
        return this.#map.get(key1)?.get(key2)?.delete(key3) ?? false;
    }
    forEach(callbackfn, thisArg) {
        this.#map.forEach((value, key1) => {
            value.forEach((value, key2) => {
                value.forEach((key3) => {
                    callbackfn.call(thisArg, key1, key2, key3, this);
                });
            });
        });
    }
    getMap() {
        return this.#map;
    }
    getSubSet(key1, key2) {
        return this.#map.get(key1)?.get(key2);
    }
    has(key1, key2, key3) {
        return this.#map.get(key1)?.get(key2)?.has(key3) ?? false;
    }
    add(key1, key2, key3) {
        let k1 = this.#map.get(key1);
        if (k1 === undefined) {
            k1 = new Map();
            this.#map.set(key1, k1);
        }
        let k2 = k1.get(key2);
        if (k2 === undefined) {
            k2 = new Set();
            k1.set(key2, k2);
        }
        k2.add(key3);
        return this;
    }
    get size() {
        let size = 0;
        for (const [, m1] of this.#map) {
            for (const [, m2] of m1) {
                size += m2.size;
            }
        }
        return size;
    }
    [Symbol.iterator] = () => {
        return this.entries();
    };
    entries() {
        const iterator1 = this.#map.entries();
        let iterator2 = null;
        let iterator3 = null;
        let current1;
        let current2;
        const next = () => {
            if (iterator2 == null) {
                current1 = iterator1.next();
                if (current1.done) {
                    return { done: true };
                }
                iterator2 = current1.value[1].entries();
            }
            if (iterator3 == null) {
                current2 = iterator2.next();
                if (current2.done) {
                    iterator2 = null;
                    return next();
                }
                iterator3 = current2.value[1].entries();
            }
            const current3 = iterator3.next();
            if (current3.done) {
                iterator3 = null;
                return next();
            }
            return { value: [current1.value[0], current2.value[0], current3.value[0]], done: false };
        };
        return {
            next,
            [Symbol.iterator]() {
                return this;
            },
        };
    }
}

function setTimeoutPromise(timeout, signal) {
    return new Promise((resolve, reject) => {
        const timeoutID = setTimeout(resolve, timeout);
        if (signal) {
            if (signal.aborted) {
                clearTimeout(timeoutID);
                reject(new Error('timeout aborted'));
            }
            else {
                signal.addEventListener('abort', () => {
                    clearTimeout(timeoutID);
                    reject(new Error('timeout aborted'));
                });
            }
        }
    });
}

export { BugReporter, Color, FpsCounter, Map2, Map3, MyEventTarget, Queue, Set2, Set3, StaticEventTarget, base64ToArrayBuffer, debugMap, debugOnce, debugSet, errorMap, errorOnce, errorSet, fetchApi, fileToBase64, fileToImage, infoMap, infoOnce, infoSet, isHTTPSuccess, joinPath, logMap, logOnce, logSet, once, readFileAsText, setTimeoutPromise, toHumanReadable, warnMap, warnOnce, warnSet };
