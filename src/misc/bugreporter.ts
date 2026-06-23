import { Set2 } from '../set/set2';

export type BugSeverity = 'info' | 'debug' | 'warning' | 'error';
export type BugReport = {
	severity: BugSeverity;
	message: string;
};

export class BugReporter {
	static readonly #eventTarget = new EventTarget();
	static #dispatched = new Set2<BugSeverity, string>();

	static addEventListener(type: string, callback: EventListenerOrEventListenerObject | null, options?: AddEventListenerOptions | boolean): void {
		this.#eventTarget.addEventListener(type, callback, options);
	}

	static removeEventListener(type: string, callback: EventListenerOrEventListenerObject | null, options?: EventListenerOptions | boolean): void {
		this.#eventTarget.removeEventListener(type, callback, options);
	}

	static reportBug(severity: BugSeverity, message: string): void {
		if (this.#dispatched.has(severity, message)) {
			return;
		}

		this.#dispatched.add(severity, message);
		this.#eventTarget.dispatchEvent(new CustomEvent<BugReport>('report', {
			detail: {
				severity,
				message,
			},
		}));
	}
}
