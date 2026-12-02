// union
type bla = 'huh' | 'wow' | 'amazing!';

// intersection
interface Hoi {
	x: number;
}
interface Wow {
	y: string;
}

type Beide = Hoi & Wow;
let huh: Beide = { x: 24, y: 'hoi' };

type ProductDto = { id: number; description: string; price: number };
type SelectableProduct = Omit<ProductDto, 'id'> & { isSelected: boolean };
let prod: SelectableProduct = { description: '', isSelected: true, price: 284 };

// type vs interface???
// - beide komen niet in .js-output terecht
// - heel weinig.
// - wanneer het een wanneer het ander:
//   - interface voelen wat bekender
//   - interfaces zijn simpeler want je kan er minder mee.
// - wat je met een type kan:
//   - Dng & Bla mergen
//   - mapped type  keyof
//   - conditional type

