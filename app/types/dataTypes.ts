export class Space {
	id: number;
	name: string;
	url: string;
	city: string;
	capacity: number;
	pricePerHour: number;
	available: boolean;
	premium: boolean;
	rating: number;
	equipments: string[];

	constructor(params: {
		id: number;
		name: string;
		url: string;
		city: string;
		capacity: number;
		pricePerHour: number;
		available: boolean;
		premium: boolean;
		rating: number;
		equipments: string[];
	}) {
		this.id = params.id;
		this.name = params.name;
		this.url = params.url
		this.city = params.city;
		this.capacity = params.capacity;
		this.pricePerHour = params.pricePerHour;
		this.available = params.available;
		this.premium = params.premium;
		this.rating = params.rating;
		this.equipments = params.equipments;
	}
}

export class Reservation {
	id: string;
	spaceId: number;
	spaceName: string;
	duration: number;
	totalCost: number;
	date: string;

	constructor(params: {
		id: string;
		spaceId: number;
		spaceName: string;
		duration: number;
		totalCost: number;
		date: string;
	}) {
		this.id = params.id;
		this.spaceId = params.spaceId;
		this.spaceName = params.spaceName;
		this.duration = params.duration;
		this.totalCost = params.totalCost;
		this.date = params.date;
	}
}
