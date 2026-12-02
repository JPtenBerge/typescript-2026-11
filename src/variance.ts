// covariance and contravariance


// let bla: number = 14;
// bla = 'sdjflkdsf';

let eerste = (text: string)=> `${text}${text}`;
let tweede = (text: string | undefined)=> String(text);

// eerste = tweede //💥
// tweede = eerste //👍

tweede(undefined);

// eerste('qqq');

let multiply = (a: number, b: number) => a * b;
let divide = (a: number, b: number) => b === 0 ? undefined : a / b;

// multiply = divide //💥
// divide = multiply //👍
// multiply(4, 8)


let vijfde = (a: number, b: number) => a * b;
let zesde = (a: number) => a * a;

vijfde = zesde //
// zesde = vijfde //💥
vijfde(25, 80);

[1,2,3].forEach((item) => console.log(item));
