import { Set3 } from '../dist/index.js';

console.log('Start test Set3');

const set3 = new Set3();

let value = 0;
set3.add('A', 'a', 'Aa');
set3.add('A', 'b', 'Ab');
set3.add('A', 'c', 'Ac');
set3.add('B', 'a', 'Ba');
set3.add('B', 'b', 'Bb');
set3.add('B', 'c', 'Bc');
set3.add('C', 'a', 'Ca');
set3.add('D', 'a', 'Da');
set3.add('D', 'b', 'Db');
set3.add('D', 'c', 'Dc');

console.log(set3);

for (const [k1, k2, k3] of set3) {
	console.log('iter', k1, k2, k3);
	if (k1 == 'B') {
		console.log('deleting', k1, k2, k3);
		set3.delete(k1, k2, k3);
	}
}


console.log('List 2');


console.log(`'A', 'a', 'Aa'`, set3.has('A', 'a', 'Aa'));
console.log(`'A', 'b', 'Ab'`, set3.has('A', 'b', 'Ab'));
console.log(`'A', 'c', 'Ac'`, set3.has('A', 'c', 'Ac'));
console.log(`'B', 'a', 'Ba'`, set3.has('B', 'a', 'Ba'));
console.log(`'B', 'b', 'Bb'`, set3.has('B', 'b', 'Bb'));
console.log(`'B', 'c', 'Bc'`, set3.has('B', 'c', 'Bc'));
console.log(`'C', 'a', 'Ca'`, set3.has('C', 'a', 'Ca'));
console.log(`'D', 'a', 'Da'`, set3.has('D', 'a', 'Da'));
console.log(`'D', 'b', 'Db'`, set3.has('D', 'b', 'Db'));
console.log(`'D', 'c', 'Dc'`, set3.has('D', 'c', 'Dc'));
