import { on } from 'svelte/events';
import { createSubscriber } from 'svelte/reactivity';

export class Persistent<T> {
	#key: string;
	#default_value: T;
	#subscribe: ReturnType<typeof createSubscriber>;
	#update: (() => void) | undefined;

	constructor(key: string, default_value: T) {
		this.#key = key;
		this.#default_value = default_value;
		this.#subscribe = createSubscriber((update) => {
			this.#update = update;
			return on(window, 'storage', (event) => {
				if (event.key === this.#key) {
					update();
				}
			});
		});
	}

	get value(): T {
		this.#subscribe();
		const stored = globalThis.localStorage?.getItem(this.#key);
		if (stored === null) {
			return this.#default_value;
		}
		try {
			return JSON.parse(stored) as T;
		} catch {
			return this.#default_value;
		}
	}

	set value(new_value: T) {
		globalThis.localStorage?.setItem(this.#key, JSON.stringify(new_value));
		this.#update?.();
	}
}
