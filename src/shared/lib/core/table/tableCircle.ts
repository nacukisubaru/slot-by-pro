import { COLORS, SEAT_SIZE } from '../constants';
import { Group } from 'konva/lib/Group';
import { Circle } from 'konva/lib/shapes/Circle';

class TableCircle {
	options: any = {};
	draggable = true;
	element = new Group({
		draggable: true,
	});
	shape: any;
	seats: any;

	sizes: any = {
		s: 25,
		m: 35,
		l: 45,
		xl: 50,
	};

	radius: any = this.sizes.s;

	constructor(options = {}) {
		this.options = options;

		this.element.x(-this.radius)
		this.element.y(-this.radius)

		this.initShape();
		this.initSeats();
		this.reorder();
	}

	private initShape() {
		this.radius = this.sizes[`${this.options.size}`];

		this.shape = new Circle({
			x: this.radius,
			y: this.radius,
			radius: this.radius,
			fill: 'white',
			stroke: 'black',
			strokeWidth: 2,
		});

		this.element.add(this.shape);
	}

	private initSeats() {
		const TAU = Math.PI * 2;
		let seats = new Group({name: 'seats'});
		this.seats = seats;

		for (let i = 0; i < this.options.capacity; i++) {
			const seat = new Circle({
				x: 0,
				y: 0,
				radius: SEAT_SIZE,
				fill: COLORS.SEATS.INACTIVE,
			});
			seat.y(this.radius + Math.cos(i * (TAU / this.options.capacity)) * this.radius);
			seat.x(this.radius + Math.sin(i * (TAU / this.options.capacity)) * this.radius);

			seats.add(seat);
		}

		this.element.add(seats);
	}

	private reorder() {
		this.element.children[1].zIndex(0);
	}
}

export default TableCircle;
