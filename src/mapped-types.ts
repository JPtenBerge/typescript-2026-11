type Config = {
	baseUrl: string;
	nrOfItemsPerPage: number;
	themeColor: string;
};
type ConfigPartial = Partial<Config>;

type OptionalConfig = {
	[P in keyof Config]?: Config[P];
};
// type DtoInForm = {
//     [P in keyof Config]: FormControl<Config[P]>;
// }

const doeIets = (config: OptionalConfig) => {};
doeIets({ baseUrl: '...' });

// conditional types
type Bla<T> = T extends string ? number[] : T;

let a: Bla<string> = [4, 8, 15];
let b: Bla<number>;
let c: Bla<boolean>;

// DTOs   frontend <===> backend  fetch()  JSON  strings booleans numbers null objecten arrays / geen: functies bigint Date Temporal
// - datumstring: "2026-12-02T12:04:00Z"

type ProductGetResponseDto<T extends 'raw' | 'parsed' = 'parsed'> = {
	name: string;
	price: number;
	dateAdded: T extends 'raw' ? string : Temporal.PlainDate;
};

// Data Access Layer  fetch()

function getProducts(): ProductGetResponseDto {
	let response: ProductGetResponseDto<'raw'> = {
		name: 'Hairbrush',
		price: 123,
		dateAdded: '2026-12-02T12:04:00Z',
	};

	return {
		name: response.name,
		price: response.price,
		dateAdded: Temporal.PlainDate.from(response.dateAdded),
	};
}
