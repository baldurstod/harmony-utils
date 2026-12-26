/**
 * Map3 holds a key-key-key-value quadruplet using an underlying Map
 * Any value can be used as either keys or value
 */
export class Map3<K1, K2, K3, V> {
	#map = new Map<K1, Map<K2, Map<K3, V>>>();

	constructor(source?: Map3<K1, K2, K3, V>) {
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

	clear(): void {
		this.#map.clear();
	}

	delete(key1: K1, key2: K2, key3: K3): boolean {
		return this.#map.get(key1)?.get(key2)?.delete(key3) ?? false;
	}

	forEach(callbackfn: (value: V, key1: K1, key2: K2, key3: K3, map: Map3<K1, K2, K3, V>) => void, thisArg?: unknown): void {
		this.#map.forEach(
			(value: Map<K2, Map<K3, V>>, key1: K1) => {
				value.forEach(
					(value: Map<K3, V>, key2: K2) => {
						value.forEach(
							(value: V, key3: K3) => {
								callbackfn.call(thisArg, value, key1, key2, key3, this);
							}
						)
					}
				)
			},
		);
	}

	get(key1: K1, key2: K2, key3: K3): V | undefined {
		return this.#map.get(key1)?.get(key2)?.get(key3);
	}

	getMap(): Map<K1, Map<K2, Map<K3, V>>> {
		return this.#map;
	}

	getSubMap(key1: K1): Map<K2, Map<K3, V>> | undefined {
		return this.#map.get(key1);
	}

	getSubMap2(key1: K1, key2: K2): Map<K3, V> | undefined {
		return this.#map.get(key1)?.get(key2);
	}

	has(key1: K1, key2: K2, key3: K3): boolean {
		return this.#map.get(key1)?.get(key2)?.has(key3) ?? false;
	}

	set(key1: K1, key2: K2, key3: K3, value: V): this {
		let k1 = this.#map.get(key1);
		if (k1 === undefined) {
			k1 = new Map<K2, Map<K3, V>>();
			this.#map.set(key1, k1);
		}

		let k2 = k1.get(key2);
		if (k2 === undefined) {
			k2 = new Map<K3, V>();
			k1.set(key2, k2);
		}

		k2.set(key3, value);
		return this;
	}

	get size(): number {
		let size = 0

		for (const [, m1] of this.#map) {
			for (const [, m2] of m1) {
				size += m2.size;
			}
		}

		return size;
	}

	[Symbol.iterator] = (): Map3Iterator<[K1, K2, K3, V]> => {
		return this.entries();
	}

	entries(): Map3Iterator<[K1, K2, K3, V]> {
		const iterator1 = this.#map.entries();
		let iterator2: MapIterator<[K2, Map<K3, V>]> | null = null;
		let iterator3: MapIterator<[K3, V]> | null = null;

		let current1: IteratorResult<[K1, Map<K2, Map<K3, V>>], undefined>;
		let current2: IteratorResult<[K2, Map<K3, V>], undefined>;

		const next = (): IteratorResult<[K1, K2, K3, V], undefined> => {
			if (iterator2 == null) {
				current1 = iterator1.next();
				if (current1.done) {
					return { done: true } as IteratorResult<[K1, K2, K3, V], undefined>;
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

			return { value: [current1.value![0], current2.value![0], current3.value[0], current3.value[1]], done: false };
		}

		return {
			next,
			[Symbol.iterator](): Map3Iterator<[K1, K2, K3, V]> {
				return this;
			},
		};
	}
}

export interface Map3Iterator<T> extends IteratorObject<T, BuiltinIteratorReturn, unknown> {
	[Symbol.iterator](): Map3Iterator<T>;
}
