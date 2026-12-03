type Config = { x: string; y: number; z: { hoi: string } };
let partial: Partial<Config> = {
	z: {},
};

type PartialDeep<T> = {
	[P in keyof T]?: T[P] extends object ? PartialDeep<T[P]> : T[P];
};

let deeppartial: PartialDeep<Config> = {
	z: {},
};

type Person = {
	name: string;
	age: number;
	settings: {
		nrOfItemsPerPage: number;
	};
};

function createPerson(overrides?: Partial<Person>): Person {
	return {
		name: 'Paul',
		age: 36,
		settings: { nrOfItemsPerPage: 10 },
		...overrides,
	};
}
createPerson();
createPerson({ name: 'Frank' });
createPerson({ age: 99 });
