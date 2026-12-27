/**
 * Set3 holds a key-key-key tuple using underlying Maps / Set
 * Any value can be used as either keys
 */
export class Set3<K1, K2, K3> {
	readonly #map = new Map<K1, Map<K2, Set<K3>>>();

	clear(): void {
		this.#map.clear();
	}

	delete(key1: K1, key2: K2, key3: K3): boolean {
		return this.#map.get(key1)?.get(key2)?.delete(key3) ?? false;
	}

	forEach(callbackfn: (key1: K1, key2: K2, key3: K3, set: Set3<K1, K2, K3>) => void, thisArg?: unknown): void {
		this.#map.forEach(
			(value: Map<K2, Set<K3>>, key1: K1) => {
				value.forEach(
					(value: Set<K3>, key2: K2) => {
						value.forEach(
							(key3: K3) => {
								callbackfn.call(thisArg, key1, key2, key3, this);
							}
						)
					}
				)
			},
		);
	}

	getMap(): Map<K1, Map<K2, Set<K3>>> {
		return this.#map;
	}

	getSubSet(key1: K1, key2: K2): Set<K3> | undefined {
		return this.#map.get(key1)?.get(key2);
	}

	has(key1: K1, key2: K2, key3: K3): boolean {
		return this.#map.get(key1)?.get(key2)?.has(key3) ?? false;
	}

	add(key1: K1, key2: K2, key3: K3): this {
		let k1 = this.#map.get(key1);
		if (k1 === undefined) {
			k1 = new Map<K2, Set<K3>>();
			this.#map.set(key1, k1);
		}

		let k2 = k1.get(key2);
		if (k2 === undefined) {
			k2 = new Set<K3>();
			k1.set(key2, k2);
		}

		k2.add(key3);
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

	[Symbol.iterator] = (): Set3Iterator<[K1, K2, K3]> => {
		return this.entries();
	}

	entries(): Set3Iterator<[K1, K2, K3]> {
		const iterator1 = this.#map.entries();
		let iterator2: MapIterator<[K2, Set<K3>]> | null = null;
		let iterator3: SetIterator<[K3, K3]> | null = null;

		let current1: IteratorResult<[K1, Map<K2, Set<K3>>], undefined>;
		let current2: IteratorResult<[K2, Set<K3>], undefined>;

		const next = (): IteratorResult<[K1, K2, K3], undefined> => {
			if (iterator2 == null) {
				current1 = iterator1.next();
				if (current1.done) {
					return { done: true } as IteratorResult<[K1, K2, K3], undefined>;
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

			return { value: [current1.value![0], current2.value![0], current3.value[0]], done: false };
		}

		return {
			next,
			[Symbol.iterator](): Set3Iterator<[K1, K2, K3]> {
				return this;
			},
		};
	}
}

interface Set3Iterator<T> extends IteratorObject<T, BuiltinIteratorReturn, unknown> {
	[Symbol.iterator](): Set3Iterator<T>;
}
