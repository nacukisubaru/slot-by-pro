import Konva from 'konva';
import { assets } from '../game';

class ImageStatus {
	options: any = {
		booked: 0,
		name: '',
		soon: false,
	};

	element = new Konva.Group();
	nameNode: any;
	bookedTextNode: any;
	bookedBGNode: any;
	bookedGroupNode: any;
	soonNode: any;

	private nameWidth: any;

	constructor(options = {}) {
		this.options = options;

		this.initName(this.options.name);
		this.initBooked(this.options.booked);
		this.initSoon(this.options.soon);
		this.updatePositions();
	}

	initName(name: string) {
		const text = new Konva.Text({
			x: 0,
			y: 14,
			text: name,
			fontSize: 14,
			fontFamily: 'Arial',
			fill: 'black',
		});

		this.nameWidth = text.width();
		this.nameNode = text;
		this.element.add(text);
	}

	initBooked(number: number) {
		const group = new Konva.Group();
		const text = new Konva.Text({
			x: 0,
			y: 1,
			text: `${number}`,
			fontSize: 12,
			fontFamily: 'Arial',
			fill: 'white',
		});
		var bg = new Konva.Rect({
			x: 0,
			y: 0,
			width: 20,
			height: 12,
			fill: '#2D9BF0',
			cornerRadius: 4,
		});

		text.x(bg.width() / 2 - text.width() / 2);

		group.add(bg);
		group.add(text);

		// group.x(this.nameWidth / 2 - bg.width() / 2);
		this.bookedBGNode = bg;
		this.bookedTextNode = text;
		this.bookedGroupNode = group;
		this.element.add(group);
	}

	initSoon(state: boolean) {
		const icon = new Konva.Image({
			x: 0,
			y: 28,
			image: assets.iconClock,
			width: 15,
			height: 15,
		});

		icon.x(this.nameWidth / 2 - icon.width() / 2);

		icon.hide();
		if (state) {
			icon.show();
		}

		this.soonNode = icon;
		this.element.add(icon);
	}

	private updatePositions() {
		this.bookedTextNode.x(
			this.bookedBGNode.width() / 2 - this.bookedTextNode.width() / 2,
		);
		this.nameNode.x(
			this.bookedBGNode.width() / 2 - this.nameNode.width() / 2,
		);
		this.soonNode.x(
			this.bookedBGNode.width() / 2 - this.soonNode.width() / 2,
		);
	}

	setName(name: string) {
		this.nameNode.text(name);
		this.updatePositions();
	}

	setBooked(number: number) {
		if (number <= 0) {
			this.bookedGroupNode.hide();
			return;
		}
		this.bookedGroupNode.show();
		this.bookedTextNode.text(`${number}`);
		this.updatePositions();
	}

	setSoon(state: boolean) {
		state == true ? this.soonNode.show() : this.soonNode.hide();
		this.updatePositions();
	}
}

export default ImageStatus;
