/**
 * 클래스명을 조건부로 결합하는 유틸리티 함수
 * clsx와 class-variance-authority의 기능을 결합
 */

type ClassValue =
	| string
	| number
	| boolean
	| undefined
	| null
	| ClassValue[]
	| Record<string, boolean>;

export function cn(...inputs: ClassValue[]): string {
	const classes: string[] = [];

	for (const input of inputs) {
		if (!input) continue;

		if (typeof input === 'string' || typeof input === 'number') {
			classes.push(String(input));
		} else if (Array.isArray(input)) {
			const result = cn(...input);
			if (result) classes.push(result);
		} else if (typeof input === 'object' && input !== null) {
			for (const [key, value] of Object.entries(input)) {
				if (value) classes.push(key);
			}
		}
	}

	return classes.join(' ');
}
