/**
 * Set2 holds a key-key pair using an underlying Set
 * Any value can be used as either keys
 */
export class Set2<K1, K2> {
	readonly #map = new Map<K1, Set<K2>>();

	clear(): void {
		this.#map.clear();
	}

	delete(key1: K1, key2: K2): boolean {
		return this.#map.get(key1)?.delete(key2) ?? false;
	}

	forEach(callbackfn: (key1: K1, key2: K2, map: Set2<K1, K2>) => void, thisArg?: unknown): void {
		this.#map.forEach(
			(value: Set<K2>, key1: K1) => {
				value.forEach(
					(key2: K2) => callbackfn.call(thisArg, key1, key2, this)
				)
			},
		);
	}

	getMap(): Map<K1, Set<K2>> {
		return this.#map;
	}

	getSubSet(key1: K1): Set<K2> | undefined {
		return this.#map.get(key1);
	}

	has(key1: K1, key2: K2): boolean {
		return this.#map.get(key1)?.has(key2) ?? false;
	}

	add(key1: K1, key2: K2): this {
		if (!this.#map.has(key1)) {
			this.#map.set(key1, new Set<K2>());
		}

		this.#map.get(key1)!.add(key2);
		return this;
	}

	get size(): number {
		let size = 0

		for (const [, m] of this.#map) {
			size += m.size;
		}

		return size;
	}

	[Symbol.iterator] = (): Set2Iterator<[K1, K2]> => {
		const iterator1 = this.#map.entries();
		let iterator2: SetIterator<K2> | null = null;

		let current1: IteratorResult<[K1, Set<K2>], undefined>;

		const next = (): IteratorResult<[K1, K2], undefined> => {
			if (iterator2 == null) {
				current1 = iterator1.next();
				if (current1.done) {
					return { done: true } as IteratorResult<[K1, K2], undefined>;
				}

				iterator2 = current1.value[1].keys();
			}

			const current2 = iterator2.next();
			if (current2.done) {
				iterator2 = null;
				return next();
			}

			return { value: [current1.value![0], current2.value], done: false };
		}

		return {
			next: next,
			[Symbol.iterator](): Set2Iterator<[K1, K2]> {
				return this;
			},
		};
	}
}

interface Set2Iterator<T> extends IteratorObject<T, BuiltinIteratorReturn, unknown> {
	[Symbol.iterator](): Set2Iterator<T>;
}
