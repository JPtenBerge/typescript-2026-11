// discriminated union

type Car = { type: 'car'; make: string; model: string };
type Laptop = { type: 'laptop'; manufacturer: string; buildYear: number };

let peugeot: Car | Laptop = { type: 'car', make: 'Peugeot', model: '208' } as Car | Laptop;

if (peugeot.type === 'car') {
	console.log(peugeot);
} else {
	// peugeot.
}

// never
function throwError(msg: string): never {
    throw new Error(msg);
}

console.log('hoi');
console.log('hoi');
console.log('hoi');
console.log('hoi');
// throwError('qwerty');
// console.log('hoi');
// console.log('hoi');
// console.log('hoi');







