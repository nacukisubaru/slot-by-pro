import Konva from 'konva';
import { assets } from '../game';
import { COLORS, DIAGRAM_STATE, FONT, TABLE } from '../constants';
import Table from './table';

class ImageStatus {
	options: any = {
		booked: 0,
		name: '',
		soon: false,
		guestName: '',
	};

	origin: any;

	element = new Konva.Group({name: 'imageStatus'});
	nameNode: any;
	bookedNode: any;
	iconNode: any;
	guestNameNode: any;
	diagramNode: any;

	private table: Table;
	private tableShapeNode: any;

	private isIconVisible = false;
	private nameWidth: any;
	private initialTableShapeSize = {
		width: 0,
		height: 0,
	}

	constructor(options = {}, table: Table) {
		this.nameWidth;
		this.options = options;
		this.table = table;
		this.tableShapeNode = table.shape;
		this.origin = this.getTableCenter();
		this.initialTableShapeSize = this.initTableShapeSize();

		this.initDiagram();
		this.setDiagram('free', 0);
		this.initName(this.options.name);
		this.initGuestName(this.options.guestName);
		this.initBooked(this.options.booked);
		this.initIcon(this.options.soon);
		// this.updatePositions();
		// this.debug();
	}

	debug(){
		let rect = new Konva.Rect({
			x: 0,
			y: 0,
			width: this.element.getClientRect().width,
			height: this.element.getClientRect().height,
			stroke: 'green',
		});
		this.element.add(rect);

		console.log(this.element);
	}

	private initName(name: string) {
		const group = new Konva.Group();
		const text = new Konva.Text({
			x: 0,
			y: 0,
			text: name,
			fontSize: 14,
			fontFamily: FONT.REGULAR,
			fill: 'black',
			fontStyle: '600',
			align: 'center',
			name: 'text',
		});
		const bg = new Konva.Rect({
			x: 0,
			y: 0,
			width: 28,
			height: 16,
			fill: '#F3F4F7',
			cornerRadius: 20,
		});

		this.nameWidth = text.width();
		this.nameNode = group;

		text.width(bg.width());
		// bg.y(text.y() - ((bg.height() - text.height()) / 2) - 1);
		group.x(this.getTableCenter().x - bg.width() / 2);
		group.y(this.getTableCenter().y - bg.height() / 2);
		text.y(2);

		group.add(bg);
		group.add(text);
		this.element.add(group);
	}

	private initBooked(number: number) {
		const group = new Konva.Group({ width: 14 });
		const text = new Konva.Text({
			x: 0,
			y: 1,
			text: `${number}`,
			fontSize: 12,
			fontFamily: FONT.SUBFACE,
			fill: 'black',
			fontStyle: '600',
			name: 'booked',
			align: 'center',
			width: 14,
		});

		group.add(text);

		group.x(this.getTableCenter().x - text.width() / 2);
		group.y(this.getTableCenter().y - text.height() / 2 + 15);

		this.bookedNode = group;
		this.element.add(group);
	}

	private initIcon(state: boolean) {
		const icon = new Konva.Image({
			x: 0,
			y: 0,
			image: assets.iconClock,
			width: 12,
			height: 12,
		});

		icon.x(this.getTableCenter().x - icon.width() / 2);
		icon.y(this.getTableCenter().y - icon.height() / 2 + 15);

		icon.hide();
		if (state) {
			icon.show();
		}

		this.iconNode = icon;
		this.element.add(icon);
	}

	private initGuestName(name: string) {
		const tableShape = this.tableShapeNode;
		const tableWidth =
			tableShape.constructor.name == 'Circle'
				? tableShape.radius() * 2
				: tableShape.width();

		const guestName = new Konva.Text({
			x: 0,
			y: 0,
			text: name,
			fontSize: 10,
			fontFamily: FONT.SUBFACE,
			fill: 'black',
			ellipsis: true,
			width: tableWidth,
			wrap: 'none',
		});

		this.guestNameNode = guestName;
		this.element.add(guestName);

		this.updateGuestNamePosition();
	}

	private initDiagram() {
		const group = new Konva.Group();
		const arcFront = new Konva.Arc({
			innerRadius: 0,
			outerRadius: 23,
			angle: 360,
			fill: COLORS.DIAGRAM.EXCEEDING,
			stroke: 'white',
			strokeWidth: 0,
			name: 'arcFront',
		});

		const arcBack = new Konva.Arc({
			innerRadius: 0,
			outerRadius: 23,
			angle: 360,
			fill: COLORS.DIAGRAM.DELAY,
			stroke: 'white',
			strokeWidth: 0,
			name: 'arcBack',
		});

		arcFront.x(this.getTableCenter().x);
		arcFront.y(this.getTableCenter().y);
		arcBack.x(this.getTableCenter().x);
		arcBack.y(this.getTableCenter().y);
		arcFront.rotate(-90);
		arcBack.rotate(-90);

		this.diagramNode = group;

		group.add(arcBack);
		group.add(arcFront);
		this.element.add(group);
	}

	private getTableCenter() {
		const tableWidth = this.initialTableShapeSize.width;
		const tableHeight = this.initialTableShapeSize.height;

		let res = { x: 0, y: 0 };

		res.x = tableWidth / 2;
		res.y = tableHeight / 2;

		return res;
	}

	private initTableShapeSize(){
		const isCircle = this.tableShapeNode.constructor.name == 'Circle';
		const size = {width: 0, height: 0};
		const shape = this.tableShapeNode

		if(isCircle){
			size.width = shape.radius() * 2;
			size.height = shape.radius() * 2;
        } else {
			size.width = shape.width();
			size.height = shape.height();
        }

		return size;
	}

	private updatePositions() {
		const icon = this.iconNode;
		const booked = this.bookedNode;
		const iconX = this.getTableCenter().x - icon.width() / 2 - 5;
		const bookedAndIconShow = this.isIconVisible && this.options.booked > 0;
		const bookedOrIconShow = this.isIconVisible || this.options.booked > 0;

		if (bookedAndIconShow) {
			icon.x(iconX);
			icon.y(this.getTableCenter().y - icon.height() / 2 + 15);
			booked.x(iconX + booked.width() - 5);
			return;
		}
		if (bookedOrIconShow) {
			icon.x(this.getTableCenter().x - icon.width() / 2);
			booked.x(this.getTableCenter().x - booked.width() / 2);
			return;
		}
	}

	private updateGuestNamePosition() {
		const tableAbsolutePosition = this.tableShapeNode.absolutePosition();
		const guestNameNode = this.guestNameNode;
		const textWidth = guestNameNode.getTextWidth();
		const isCircle = this.tableShapeNode.constructor.name == 'Circle';
		const isQuad = this.table.options.form == TABLE.FORMS.QUAD;
		const isMsize = this.table.options.size == TABLE.SIZES.M;
		const isLsize = this.table.options.size == TABLE.SIZES.L;

		console.log(isMsize);

		const rotation = this.tableShapeNode.rotation() % 360;
		const quadRotation = this.tableShapeNode.rotation() % 90;

		guestNameNode.absolutePosition(tableAbsolutePosition);
		guestNameNode.x(this.getTableCenter().x - textWidth / 2);

		if (isCircle) {
			guestNameNode.y(- 15);
		} else if (isQuad){
			guestNameNode.y(this.getTableCenter().y + 
				Math.min(
					-Math.abs((Math.sin(Math.PI / 180 * (quadRotation + 35)) * this.initialTableShapeSize.width / 2)) - this.initialTableShapeSize.height / 2 + 5
					,
					-this.initialTableShapeSize.height / 2 - 15
				)
			);
		} else {
			guestNameNode.y(this.getTableCenter().y + 
				Math.min(
					-Math.abs((Math.sin(Math.PI / 180 * rotation) * this.initialTableShapeSize.width / 2)) - this.initialTableShapeSize.height / 2 + 10
					,
					-this.initialTableShapeSize.height / 2 - 21
				)
			);

			if(isMsize){
				guestNameNode.y(this.getTableCenter().y + 
					Math.min(
						-Math.abs((Math.sin(Math.PI / 180 * rotation) * this.initialTableShapeSize.width / 2)) - this.initialTableShapeSize.height / 2 + 20
						,
						-this.initialTableShapeSize.height / 2 - 21
					)
				);
			}
			else if(isLsize){
				guestNameNode.y(this.getTableCenter().y + 
					Math.min(
						-Math.abs((Math.sin(Math.PI / 180 * rotation) * this.initialTableShapeSize.width / 2)) - this.initialTableShapeSize.height / 2 + 30
						,
						-this.initialTableShapeSize.height / 2 - 21
					)
				);
			}
		}
	}

	setName(name: string) {
		const text = this.nameNode.find('.text')[0];
		text.text(name);
	}

	setBooked(number: number) {
		this.options.booked = number;
		const node = this.bookedNode.find('.booked')[0];
		if (number <= 0) {
			this.bookedNode.hide();
			return;
		}

		this.updatePositions();
		this.bookedNode.show();
		node.text(`${number}`);
	}

	setIcon(iconName: string) {
		if (iconName == '') {
			this.iconNode.hide();
			this.isIconVisible = false;
			this.updatePositions();
			return;
		}

		this.iconNode.image(assets[`${iconName}`], iconName);
		this.isIconVisible = true;
		this.updatePositions();
		this.iconNode.show();
	}

	setDiagram(state: string, progress: number) {
		const arcFront = this.diagramNode.find('.arcFront')[0];
		const arcBack = this.diagramNode.find('.arcBack')[0];
		const hasCorrectState = Object.keys(DIAGRAM_STATE).some(
			s => s.toLocaleLowerCase() == state,
		);

		if (!hasCorrectState) {
			throw new Error(`Invalid diagram state: ${state}`);
			return;
		}

		if (state == DIAGRAM_STATE.FREE) {
			arcFront.hide();
			arcBack.hide();
			return;
		}

		if (progress < 0 || progress > 1) {
			throw new Error(`Invalid diagram progress: ${progress}`);
			return;
		}

		if (state == 'exceeding') {
			arcFront.angle(360 * progress);
			arcFront.show();
			arcFront.fill(COLORS.DIAGRAM.EXCEEDING);

			arcBack.show();
			arcBack.angle(360);
			arcBack.fill(COLORS.DIAGRAM.BUSY);
			return;
		}

		arcBack.show();
		arcFront.hide();
		arcBack.angle(progress * 360);
		arcBack.fill(DIAGRAM_STATE[state.toLocaleUpperCase()]);
	}

	setGuestName(name: string) {
		this.options.guestName = name;
		if (name == '') {
			this.guestNameNode.hide();
			return;
		}

		this.guestNameNode.text(name);
		this.updateGuestNamePosition();
		this.guestNameNode.show();
	}
}

export default ImageStatus;
