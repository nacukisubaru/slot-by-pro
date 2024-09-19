import Konva from "konva";
import { assets } from "../game";
import { FONT } from "../constants";

class ImageStatus {
	options: any = {
		booked: 0,
		name: '',
		soon: false,
		guestName: '',
	}
	
	element = new Konva.Group();
	nameNode: any;
	bookedNode: any;
	iconNode: any;
	guestNameNode: any;
	private tableShapeNode: any;
	
	private isIconVisible = false; 
	private nameWidth: any; 

	constructor(options = {}, tableShapeNode: any){
		this.options = options;
		this.tableShapeNode = tableShapeNode;

		this.initName(this.options.name);
		this.initGuestName(this.options.guestName);
		this.initBooked(this.options.booked);
		this.initIcon(this.options.soon);

		// this.updatePositions();
	}

	private initName(name: string){
		const group = new Konva.Group();
		const text = new Konva.Text({
			x: 0,
			y: 0,
			text: name,
			fontSize: 10,
			fontFamily: FONT.REGULAR,
			fill: 'black',
			fontStyle: '600',
			align: 'center',
			name: 'text',
		});
		var bg = new Konva.Rect({
			x: 0,
			y: 0,
			width: 24,
			height: 12,
			fill: '#F3F4F7',
			cornerRadius: 20,
		});

		this.nameWidth = text.width();
		this.nameNode = group;

		text.width(bg.width());
		// bg.y(text.y() - ((bg.height() - text.height()) / 2) - 1);
		group.x(this.getTableCenter().x - (bg.width() / 2));
		group.y(this.getTableCenter().y - (bg.height() / 2));
		text.y(2)

		group.add(bg);
		group.add(text);
		this.element.add(group);
	}
	
	private initBooked(number: number){
		const group = new Konva.Group(
			{width: 14,}
		);
		const text = new Konva.Text({
			x: 0,
			y: 1,
			text: `${number}`,
			fontSize: 12,
			fontFamily: 'Open Sans',
			fill: 'black',
			fontStyle: '600',
			name: 'booked',
			align: 'center',
			width: 14,
		});
		
		group.add(text);


		group.x(this.getTableCenter().x - text.width() / 2);
		group.y(this.getTableCenter().y - text.height() / 2 + 15);

		this.bookedNode = group
		this.element.add(group);
	}

	private initIcon(state: boolean){
		const icon = new Konva.Image({
			x: 0,
			y: 0,
			image: assets.iconClock,
			width: 10,
			height: 10,
		});
  
		icon.x(this.getTableCenter().x - icon.width() / 2);
		icon.y(this.getTableCenter().y - (icon.height() / 2) + 15);

		icon.hide();
		if(state){
			icon.show();
		}

		this.iconNode = icon;
		this.element.add(icon);
	}

	private initGuestName(name: string){
		const tableShape = this.tableShapeNode
		const tableWidth = tableShape.constructor.name == 'Circle' ? tableShape.radius() * 2 : tableShape.width();
		
		const guestName = new Konva.Text({
            x: 0,
            y: 0,
            text: name,
            fontSize: 10,
            fontFamily: FONT.SUBFACE,
            fill: 'black',
			ellipsis: true,
			width: tableWidth,
			wrap: 'none'
        });
		
        this.guestNameNode = guestName;
		this.element.add(guestName);
	}

	private getTableCenter(){
		const tableShape = this.tableShapeNode;
        const tableWidth = tableShape.width();
        const tableHeight = tableShape.height();
        
        return {
            x: tableShape.x() + (tableWidth / 2),
            y: tableShape.y() + (tableHeight / 2),
        }
	}

	private updatePositions(){
		const icon = this.iconNode;
		const booked = this.bookedNode;
		const iconX = (this.getTableCenter().x - icon.width() / 2) - 8;
		const bookedAndIconShow = this.isIconVisible && this.options.booked > 0;
		const bookedOrIconShow = this.isIconVisible || this.options.booked > 0;

		if(bookedAndIconShow){
			icon.x(iconX);
			icon.y(this.getTableCenter().y - (icon.height() / 2) + 15);
			booked.x(iconX + booked.width() - 3);
			return;
		} 
		if (bookedOrIconShow){
			icon.x(this.getTableCenter().x - icon.width() / 2);
			booked.x(this.getTableCenter().x - booked.width() / 2);
			return;
		}
	}

	private updateGuestNamePosition(){
		const tableAbsolutePosition = this.tableShapeNode.absolutePosition();
		const guestNameNode = this.guestNameNode;
		const textWidth = guestNameNode.getTextWidth();
		const isCircle = this.tableShapeNode.constructor.name == 'Circle';
		
		guestNameNode.absolutePosition(tableAbsolutePosition);
		
		if(isCircle){
			console.log(this.tableShapeNode);
			const tableRadius = this.tableShapeNode.radius()
			guestNameNode.x(guestNameNode.x() - (textWidth / 2));
			// console.log(guestNameNode.y());
			guestNameNode.y(guestNameNode.y());
		} else {
			const width = this.tableShapeNode.width();
			guestNameNode.x(guestNameNode.x() + (width / 2) - (textWidth / 2))
			guestNameNode.y(guestNameNode.y() - 21);
		}
	}

	setName(name: string){
		const text = this.nameNode.find('.text')[0];
		text.text(name);
	}
	
	setBooked(number: number){
		this.options.booked = number;
		const node = this.bookedNode.find('.booked')[0];

		if(number <= 0){
			this.bookedNode.hide();
			return;
		}

		this.updatePositions();
		this.bookedNode.show();
		node.text(`${number}`);
	}
	
	setIcon(iconName: string){		
		if(iconName == '') {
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

	setGuestName(name: string, posY?: number){
		this.options.guestName = name;
		if(name == ''){
            this.guestNameNode.hide();
            return;
        }

		this.guestNameNode.text(name);
		this.updateGuestNamePosition();
		this.guestNameNode.show();
		
		if(posY){
			this.guestNameNode.y(posY)
		}
	}
}

export default ImageStatus;