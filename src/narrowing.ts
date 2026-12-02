let obj: unknown = { name: 'Pino', type: 'blue bird' };
console.log(obj);

if (typeof obj === 'string') {
	// obj.
}

interface Bird {
	name: string;
	type: 'blue bird' | 'yellow bird' | 'merel' | 'mockingjay';
}

function isBird(maybeBird: unknown): maybeBird is Bird {
	// correcte check!!
	if (!maybeBird) return false;
	if (typeof maybeBird !== 'object') return false;
	if (!('name' in maybeBird) || typeof maybeBird.name !== 'string') return false;
	if (!('type' in maybeBird) || typeof maybeBird.type !== 'string') return false;
	if (!['blue bird', 'yellow bird', 'merel', 'mockingjay'].includes(maybeBird.type)) return false;

	return true;
}


let obj2 = {name: 'Pino'} as Bird;


let nietEenBird = { car: 'Peugeot' };

if (isBird(obj)) {
	console.log('dit is een bird:', obj.name);
} else {
	console.log('eerste is NIET een bird');
}

if (isBird(nietEenBird)) {
	console.log('dit is een bird:', nietEenBird.name);
} else {
	console.log('dit is NIET een bird:', nietEenBird.car);
}



class HomeComponent {
    intervalId!: ReturnType<typeof setInterval>;

    ngOnInit() {
        this.intervalId = setInterval(() => {}, 1000);
    }

    ngOnDestroy() {
        // opruim
        clearInterval(this.intervalId);
    }
}