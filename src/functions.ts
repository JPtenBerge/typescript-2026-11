

function bla(p1: string, p2: number | undefined = 384, ...rest: number[]): void {

}

function test(p1: number, p2?: number) {

}
test(12);
test(12, 48);
test(12, 48);

let x: Function;

// function vs arrow function?
// - woordje function vs =>
// - function is this funky
// - () => {} this is voorspelbaarder
// - () => {} kan geen constructor zijn    new () => {}
// - vagere: arguments IIFE


function where(filter: (param: number) => boolean) {

}
where(x => x > 50);
where(x => x > 50);
where(x => x > 50);
where(x => x > 50);
where(x => x > 50);
where(x => x > 50);
where(x => x > 50);

