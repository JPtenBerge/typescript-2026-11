


function spyOn<T, U extends keyof T>(target: T, propName: T[U] extends Function ? U : never) {
    
    return {
        mockReturnValue(value: T[U] extends () => infer R ? R : never) {

        }
    }
}


let obj = {
    x: 24,
    y: 'hoi',
    doe() { return 28; },
}
spyOn(obj, 'doe').mockReturnValue(42); // ✅
spyOn(obj, 'doe').mockReturnValue('hoi'); // ❌ geen number
spyOn(obj, 'x'); // ❌ geen simpele properties
spyOn(obj, 'y'); // ❌ geen simpele properties
spyOn(obj, 'wertyuiop'); // ❌ geen niet-bestaande property


type Flatten<T> = T extends (infer R)[] ? R : T;

let a: Flatten<number[]> = 42;
let b: Flatten<string> = 'wertg';


// type Flatten<T> = T extends Array<infer R> ? T[R] : T;
