import * as Konva from 'konva';
import { COLORS, SQUARE_ROTATION } from '../constants';

class TableSquare{
	options = {};
	draggable = true;
	element = new Konva.Group({
		draggable: true,
	});
	shape;
	seats;
	rotation = SQUARE_ROTATION.HORIZONTAL; 
	private step = 30;
	constructor(options = {}){
		this.options = options;
		this.rotation = this.options.rotation || this.rotation;

		this.initShape();
		this.initWidth();
		this.initSeats();
		this.reorder();
		this.rotate(this.rotation);
	}

	private initShape(){
		this.shape = new Konva.Rect({
			x: 20,
			y: 20,
			width: 60,
			height: 60,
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
				x: 20,
				y: 20,
				radius: 10,
				fill: COLORS.SEATS.INACTIVE,
			});

			if(i == 0){
				seat.y(this.shape.y() + this.shape.height() / 2);
			}
			if(i == 1){
				seat.x(this.shape.width() + 20);
				seat.y(this.shape.y() + this.shape.height() / 2);
			}
			if(i >= 2){
				seat.x((initialX + step) * (i - 1));
			}
			if(i >= 2 + (this.options.capacity / 2) - 1){
				const half = i - (this.options.capacity / 2)
				seat.x(initialX * half + (step * half));
				seat.y(this.shape.y() + this.shape.height());
			}
			seats.add(seat);
		}

		this.element.add(seats);

	}

	private initWidth(){
		const step = this.step;
		const innerStep = 50;
		const capacity = this.options.capacity - 3;
		const initialX = this.shape.x();

		if (capacity > 0){
			this.shape.width(step + (capacity / 2 * innerStep) + 5);
		} else {
			this.shape.width(60);
		}
	}

	private reorder(){
		this.element.children[1].zIndex(0);
	}

	rotate(rType: string){
		if(!rType){
			return;
		}

		this.rotation = rType;

		this.element.rotate(-this.element.rotation());

		if(rType == SQUARE_ROTATION.HORIZONTAL){
			return
		}
		if(rType == SQUARE_ROTATION.VERTICAL){
			this.element.rotate(90);
			return
		}
		
	}
}

export default TableSquare;