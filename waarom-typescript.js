// @ts-check

// 1. intellisense / code completion
let obj = { x: 24, y: 'hoi' };
obj.z = 234567;
delete obj.x;
console.log(obj);

// 2. intellisense / code completion
function test(param1, param2) {
    console.log(param1, param2);
	// param1.
}
test(14);
test('hoi');
test();
test(4, 8, 15, 16, 23, 42);

// 3. refactoring
console.log(obj.y);
console.log(obj['y']);
let prop = 'y';
console.log(obj[prop]); 
