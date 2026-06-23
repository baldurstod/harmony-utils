import { Set2 } from '../dist/index.js';

console.log('Start test Set2');

const set2 = new Set2();

let value = 0;
set2.add('A', 'a');
set2.add('A', 'b');
set2.add('A', 'c');
set2.add('B', 'a');
set2.add('B', 'b');
set2.add('B', 'c');
set2.add('C', 'a');
set2.add('D', 'a');
set2.add('D', 'b');
set2.add('D', 'c');

console.log(set2);

for (const [k1, k2] of set2) {
	console.log(k1, k2);
	if (k1 == 'B') {
		console.log('deleting', k1, k2);
		set2.delete(k1, k2);
	}
}


console.log('List 2');


console.log(`'A', 'a'`,set2.has('A', 'a'));
console.log(`'A', 'b'`,set2.has('A', 'b'));
console.log(`'A', 'c'`,set2.has('A', 'c'));
console.log(`'B', 'a'`,set2.has('B', 'a'));
console.log(`'B', 'b'`,set2.has('B', 'b'));
console.log(`'B', 'c'`,set2.has('B', 'c'));
console.log(`'C', 'a'`,set2.has('C', 'a'));
console.log(`'D', 'a'`,set2.has('D', 'a'));
console.log(`'D', 'b'`,set2.has('D', 'b'));
console.log(`'D', 'c'`,set2.has('D', 'c'));
