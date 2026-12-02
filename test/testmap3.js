import { Map3 } from '../dist/index.js'


const map3 = new Map3();

let value = 0;
map3.set('A', 'a', 'Aa',value++);
map3.set('A', 'b', 'Ab',value++);
map3.set('A', 'c', 'Ac',value++);
map3.set('B', 'a', 'Ba',value++);
map3.set('B', 'b', 'Bb',value++);
map3.set('B', 'c', 'Bc',value++);
map3.set('C', 'a', 'Ca',value++);
map3.set('D', 'a', 'Da',value++);
map3.set('D', 'b', 'Db',value++);
map3.set('D', 'c', 'Dc',value++);


for (const [k1, k2, k3, v] of map3) {
	console.log(k1, k2, k3, v);
	if (k1 == 'B') {
		console.log('deleting', k1, k2, k3);
		map3.delete(k1, k2, k3);
	}
}
