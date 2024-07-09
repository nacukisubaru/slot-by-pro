import * as Konva from 'konva';
import { COLORS } from '../constants';

class TableCircle{
	options = {};
	draggable = true;
	element = new Konva.Group({
		draggable: true,
	});
	shape;
	seats;

	sizes = {
		s: 30,
		m: 35,
		l: 40,
		xl: 50,
	}

	radius = this.sizes.s;

	private step = 30;
	constructor(options = {}){
		this.options = options;

		this.initShape();
		this.initSeats();
		this.reorder();
	}

	private initShape(){
		this.radius = this.sizes[`${this.options.size}`]
		
		this.shape = new Konva.Circle({
			x: 0,
			y: 0,
			radius: this.radius,
			fill: 'white',
			stroke: 'black',
			strokeWidth: 2,
		});

		this.element.add(this.shape);
	}

	private initSeats(){
		const TAU = Math.PI * 2;
		let seats = new Konva.Group();
		this.seats = seats;
		const step = this.step;
		const initialX = this.shape.x();
		for (let i = 0; i < this.options.capacity; i++) {
			const seat = new Konva.Circle({
				x: 0,
				y: 0,
				radius: 10,
				fill: COLORS.SEATS.INACTIVE,
			});
			seat.y(Math.cos(i * (TAU / this.options.capacity) ) * this.radius );
			seat.x(Math.sin(i * (TAU / this.options.capacity) ) * this.radius );


			seats.add(seat);

		}

		this.element.add(seats);

	}


	private reorder(){
		this.element.children[1].zIndex(0);
	}
}

export default TableCircle;