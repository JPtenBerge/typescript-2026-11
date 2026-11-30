let x: number = 24;

let tekst: string = 'qqq';
let waarOfNietWaar: boolean = false;

let ohnee: any = 2345; // schakel je alle typesafety uit. back to JS.
// (something as any).prop = 24;
// (something as unknown as JouwService).prop = 24;



// mag alles zijn.
// mag alles mee doen.

ohnee.qwertyuiolkjnbv();

// beter unknown


let ietsminderohnee: unknown = 2345;
let grootGetal: bigint = 38484n;
let leeg1: null = null;
let leeg2: void = undefined;
let leeg3: undefined = undefined;

// leeg1 = undefined;
// leeg3 = null;

let literal: 42 = 42;

function countWords(str: string) {
	return str.split(' ').length;
}

function doe(): void {}
let result2 = doe();

// returnwaarde declareren: wel of niet?
// - wel: als de functie > 10 regels lang
// - wel: als je meerdere returns hebt staan

let eenOfAnder = huh();
if (typeof eenOfAnder === 'string') {
	// type guard: typeof Array.isArray()     bla instanceof Person
	eenOfAnder;
} else {
	eenOfAnder.toExponential();
}

function huh(): string | number {
	return 'qwer';
}

function bla(): number | null | undefined {
	if (24 > 98) {
		return 28;
	}

	return 42;
}

let result = bla();
// result && result.toExponential();

if (result) {
	// type narrowing
	result.toExponential();
}

// union types
let maximumSnelheid: 30 | 50 | 80 | 130 = 80;
let fasen: 'start' | 'midden' | 'eind' | boolean = true;

console.log(x);

let lijstje: [getal: number, dinges: number, huh: number, wow: string] = [4, 8, 15, 'hoi'];
// lijstje.getal

type Colorrrr = 'black' | 'white' | 'blue';
let kleurtje: Colorrrr = 'blue';

enum Color { // ❌💥
    Black,
    White,
    Blue,
    Purple
}
// Color.Black


