// blauwdrukken
// public kant van classes?
// hoe je interacteert met objecten/functies/returnvalues
// contract tussen gebruiker en API

// wordt gewoon weggehaald als het naar JS gaat
// => type erasure
// type-achtig
// - waarom hebben we die dingen dan?!
// BESCHRIJFT DE VORM VAN EEN OBJECT

interface Hoi {
	x: number;
	y: string;
}

interface Whaaat extends Hoi {
	z: number[];
}

let obj: Hoi = {
	x: 24,
	y: 'qwer',
};
// obj.dinges = 'qwer';

// function huh(param: Hoi & { nogiets?: string }) {
//     param.
// }
// huh(obj);

// structural typing  (sometimes knows as duck typing)
interface A {
	x: number;
}
interface B {
	x: number;
}

let a: A = { x: 24 };
let b: B = { x: 487 };
let c: { x: number } = { x: 487 };

a = b;
c = b;
c = a;

// let getal: number = 24;
// let tekstje: string = 'ds fg';
// getal = tekstje;

interface CharCountDict {
	[prop: string]: number | undefined;
	getal: 14;
}

let text = 'hallo ik ben jp en ik geef training vandaag';
let dict: Record<string, number> = {
	getal: 14,
};
// dict.bladiebla = 14;
dict['bladiebla'] = 14;

for (let char of text) {
	dict[char] ??= 0;
	dict[char]++;
}

console.log(dict);

// return 4 > 8 ? 12 : 24;


interface AddOperation {
    (p1: number, p2: number): number;
}


let addFn: AddOperation = (a, b) => a + b;



class Heuj {
    getal: number = 14;
    tekst: string = 'hoi';
}

interface Wow extends Heuj {
    hatseflats: number[];
}

let dingetje: Wow = {
    getal: 14,
    tekst: 'wsd',
    hatseflats: []
};
// dingetje.


interface Eerste { // library
    x: number;
}


let weerEentje2: Eerste = {
    x: 24,
    y: 'qwef',
};






interface Eerste { // library typing aanvullen
    y: string;
}

let weerEentje: Eerste = {
    x: 24,
    y: 'qwef',
};





