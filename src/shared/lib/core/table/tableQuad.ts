import * as Konva from 'konva';
import { COLORS } from '../constants';

class TableQuad{
	options = {};
	draggable = true;
	element = new Konva.Group({
		draggable: true,
	});
	shape;
	seats;
	private step = 30;
	constructor(options = {}){
		this.options = options;

		this.initShape();
		this.initSeats();
		this.reorder();
	}

	private initShape(){
		this.shape = new Konva.Rect({
			x: 0,
			y: 0,
			width: 100,
			height: 100,
			fill: 'white',
			stroke: 'black',
			strokeWidth: 2,
		});

		this.element.add(this.shape);
	}

	private initSeats(){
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

			seats.add(seat);
		}

		this.placeSeats();

		this.element.add(seats);

	}

	private placeSeats(){
		if(this.options.capacity == 4){
			this.placeSeats4();
		}
		if(this.options.capacity == 8){
			this.placeSeats8();
		}
		if(this.options.capacity == 12){
			this.placeSeats12();
		}
	}

	private placeSeats4(){
		let seats = this.seats.children;

		seats[0].y(this.shape.height() / 2)
		
		seats[1].x(this.shape.width() / 2);
		
		seats[2].x(this.shape.width());
		seats[2].y(this.shape.height() / 2)

		seats[3].x(this.shape.width() / 2);
		seats[3].y(this.shape.height())
	}

	private placeSeats8(){
		let seats = this.seats.children;

		let offset = 25;

		seats[0].y(this.shape.height() / 2 - offset)
		seats[1].y(this.shape.height() / 2 * 2 - offset)

		seats[2].y(this.shape.height() / 2 - offset)
		seats[3].y(this.shape.height() / 2 * 2 - offset)
		seats[2].x(this.shape.width())
		seats[3].x(this.shape.width())

		seats[4].x(this.shape.width() / 2 - offset)
		seats[5].x(this.shape.width() / 2 * 2 - offset)
		
		seats[6].x(this.shape.width() / 2 - offset)
		seats[7].x(this.shape.width() / 2 * 2 - offset)
		seats[6].y(this.shape.height())
		seats[7].y(this.shape.height())
	}

	private placeSeats12(){
		let seats = this.seats.children;

		let offset = 17.3;

		seats[0].y(this.shape.height() / 3 - offset)
		seats[1].y(this.shape.height() / 3 * 2 - offset)
		seats[2].y(this.shape.height() / 3 * 3 - offset)

		seats[3].y(this.shape.height() / 3 - offset)
		seats[4].y(this.shape.height() / 3 * 2 - offset)
		seats[5].y(this.shape.height() / 3 * 3 - offset)
		seats[3].x(this.shape.width())
		seats[4].x(this.shape.width())
		seats[5].x(this.shape.width())

		seats[6].x(this.shape.width() / 3 - offset)
		seats[7].x(this.shape.width() / 3 * 2 - offset)
		seats[8].x(this.shape.width() / 3 * 3 - offset)
		
		seats[9].y(this.shape.height())
		seats[10].y(this.shape.height())
		seats[11].y(this.shape.height())
		seats[9].x(this.shape.width() / 3 - offset)
		seats[10].x(this.shape.width() / 3 * 2 - offset)
		seats[11].x(this.shape.width() / 3 * 3 - offset)
	}


	private reorder(){
		this.element.children[1].zIndex(0);
	}
}

export default TableQuad;