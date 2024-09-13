import Konva from "konva";
import { assets } from "../game";

class ImageStatus {
	options: any = {
		booked: 0,
		name: '',
		soon: false,
		guestName: '',
	}
	
	element = new Konva.Group();
	nameNode: any;
	bookedTextNode: any;
	bookedBGNode: any;
	bookedGroupNode: any;
	iconNode: any;
	guestNameNode: any;
	private tableShapeNode: any;

	private nameWidth: any; 

	constructor(options = {}, tableShapeNode: any){
		this.options = options;
		this.tableShapeNode = tableShapeNode;

		this.initName(this.options.name);
		this.initGuestName(this.options.guestName);
		this.initBooked(this.options.booked);
		this.initSoon(this.options.soon);

		// this.updatePositions();
	}

	private initName(name: string){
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
	
	private initBooked(number: number){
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
		this.bookedGroupNode = group
		this.element.add(group);
	}

	private initSoon(state: boolean){
		const icon = new Konva.Image({
			x: 0,
			y: 28,
			image: assets.iconClock,
			width: 15,
			height: 15,
		});
  
		icon.x(this.nameWidth / 2 - icon.width() / 2);

		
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
            y: 20,
            text: name,
            fontSize: 20,
            fontFamily: 'Arial',
            fill: 'black',
			ellipsis: true,
			width: tableWidth,
			wrap: 'none'
        });
		
        this.guestNameNode = guestName;
		this.element.add(guestName);
	}

	private updatePositions(){
		this.bookedTextNode.x(this.bookedBGNode.width() / 2 - this.bookedTextNode.width() / 2);
		this.nameNode.x(this.bookedBGNode.width() / 2 - this.nameNode.width() / 2);
		this.iconNode.x(this.bookedBGNode.width() / 2 - this.iconNode.width() / 2);
	}

	private updateGuestNamePosition(){
		const tableAbsolutePosition = this.tableShapeNode.absolutePosition();
		const guestNameNode = this.guestNameNode;
		const textWidth = guestNameNode.getTextWidth();
		const isCircle = this.tableShapeNode.constructor.name == 'Circle';
		
		guestNameNode.absolutePosition(tableAbsolutePosition);
		
		if(isCircle){
			const tableRadius = this.tableShapeNode.radius()
			guestNameNode.x(guestNameNode.x() - (textWidth / 2));
			console.log(guestNameNode.y());
			guestNameNode.y(guestNameNode.y());
		} else {
			const width = this.tableShapeNode.width();
			guestNameNode.x(guestNameNode.x() + (width / 2) - (textWidth / 2))
			guestNameNode.y(guestNameNode.y() - 35);
		}

		console.log(this.options.name);
	}

	setName(name: string){
		this.nameNode.text(name);
		this.updatePositions();
	}
	
	setBooked(number: number){
		if(number <= 0){
			this.bookedGroupNode.hide();
			return;
		}
		this.bookedGroupNode.show();
		this.bookedTextNode.text(`${number}`);
		this.updatePositions();
	}
	
	setIcon(iconName: string){		
		if(iconName == '') this.iconNode.hide();
		this.iconNode.image(assets[`${iconName}`], iconName);
		console.log(assets[`${iconName}`]);
		this.iconNode.show();
		this.updatePositions();
	}

	setGuestName(name: string, posY?: number){
		if(name == ''){
            this.guestNameNode.hide();
            return;
        }

		this.guestNameNode.text(name);
		this.guestNameNode.show();
		this.updateGuestNamePosition();
		
		if(posY)
			this.guestNameNode.y(posY)
	}
}

export default ImageStatus;