import { toCapitalize } from './../lib/utils';
import * as Konva from 'konva';
import { COLORS, GRID_QUAD, SIZE_MATRIX, SQUARE_ROTATION, STATUSES, TABLE } from '../constants';
import TableSquare from './tableSquare';
import { stage } from '../game';
import ImageStatus from './imageStatus';
import TableQuad from './tableQuad';
import TableCircle from './tableCircle';
export class Table{
	options = {
		id: 0,
		form: '',
		size: '',
		name: '',
		capacity: 1,
		booked: 0,
		state: 'free',
		notes: ['note', 'note'],
		config: {},
	}
	status = '';
	isActive = true;
	isSelectable = true;
	isSelected = false;
	canSelect = true;
	id = 0;

	zoneHighlight: Konva.Rect;
	element;
	shape;
	imageStatus: ImageStatus;
	table;
	draggable = true;
	onClick: () => void;
	onUpdate: () => void;
	onSelect: (table: Table) => void;

	constructor(options = {}){
		this.options = options;
		this.validate();
		this.init();
		this.initId();
		this.initImageStatus();
		this.updatePositionImageStatus(this.options.form)
		this.setStatus(this.options.status);
		this.setBooked(this.options.booked);
		this.setSelectable(this.isSelectable);
		this.setActive(this.isActive);
		this.snapToGrid();
	}

	private validate(){
		let form;
		let size;
		let capacity;

		// form
		try{
			form = this.options.form.toUpperCase();
		} catch {
			console.warn('table has invalid form type, replaced on square form');
			form = TABLE.FORMS.SQUARE.toUpperCase();
			this.options.form = form.toLowerCase();
		}
		if(!TABLE.FORMS.hasOwnProperty(form)){
			console.warn('table has invalid form type, replaced on square form');
			form = TABLE.FORMS.SQUARE.toUpperCase();
			this.options.form = form.toLowerCase();
		}

		// size
		try{
			size = this.options.size.toUpperCase();
		} catch {
			console.warn('table has invalid size type, replaced on m size as fallback');
			size = TABLE.SIZES.M.toUpperCase();
			this.options.size = form.toLowerCase();
		}
		if(!TABLE.SIZES.hasOwnProperty(size)){
			console.warn('table has invalid size type, replaced on m size as fallback');
			size = TABLE.SIZES.M.toUpperCase();
			this.options.size = form.toLowerCase();
		}

		// capacity
		if(!this.options.capacity){
			capacity = SIZE_MATRIX[`${form}`][size.toUpperCase()][0];
			this.options.capacity = capacity;
			console.warn(`table has invalid capacity number, replaced on ${capacity}`);
		}

		let checkCapacity = SIZE_MATRIX[`${form}`][size.toUpperCase()].some(v => v == this.options.capacity);
		if(!checkCapacity){
			capacity = SIZE_MATRIX[`${form}`][size.toUpperCase()][0];
			this.options.capacity = capacity;
			console.warn(`table has invalid capacity number, replaced on ${capacity}`);
		}
	}

	private initId(){
		this.id = this.options.id || this.shape._id;
	}
	
	private init(){
		const {options} = this;
		let table;

		if(options.form == TABLE.FORMS.SQUARE){
			table = new TableSquare(options);
		}
		if(options.form == TABLE.FORMS.QUAD){
			table = new TableQuad(options);
		}
		if(options.form == TABLE.FORMS.CIRCLE){
			table = new TableCircle(options);
		}

		this.element = table.element;
		this.element.table = this;
		this.shape = table.shape;
		this.table = table;

		

		if(this.options.hasOwnProperty('isSelectable')){
			this.isSelectable = this.options.isSelectable;
		}
		if(this.options.hasOwnProperty('isActive')){
			console.log(this);
			this.isActive = this.options.isActive;
		}
		
		this.dragsControl();
	}

	private dragsControl() {
		const self = this;

		this.element.on('dragstart', (e) => {
			if (this.draggable == false) {
				this.element.stopDrag();
			}
		});

		this.element.on('dragend', (e) => {
			if(self.onUpdate){
				self.onUpdate(self);
			}
		});

		this.element.on('click',  (e) => {
			// if(self.isActive == false){
			// 	return;
			// }

			if(self.canSelect){
				self.select();
			}

			if(self.onClick){
				self.onClick(self);
			}
		});
	}

	private initImageStatus(){
		const options = {
			booked: this.options.booked,
			name: this.options.name,
			state: this.options.state,
		}
		const imageStatus = new ImageStatus(options);
		this.imageStatus = imageStatus;
		
		this.element.add(imageStatus.element);
	}

	private updatePositionImageStatus(type: string){
		const imageStatus = this.imageStatus;
		const imageStatusRect = imageStatus.element.getClientRect();

		if(type == TABLE.FORMS.SQUARE){
			const tableRect = this.shape.getClientRect();
			imageStatus.element.x((this.shape.width() + 30) / 2 - imageStatus.element.width() / 2 - 5)
			imageStatus.element.y(this.shape.height() / 2 - imageStatus.element.height() / 2)
			imageStatus.element.rotate(-imageStatus.element.getAbsoluteRotation())

			if(this.table.rotation == SQUARE_ROTATION.VERTICAL){
				imageStatus.element.rotation(-90);
				imageStatus.element.y(this.shape.height() - imageStatus.element.height() / 2)
			}
		}

		if(type == TABLE.FORMS.QUAD){
			imageStatus.element.x((this.shape.width()) / 2 - imageStatus.bookedBGNode.width() / 2)
			imageStatus.element.y((this.shape.height()) / 2 - imageStatusRect.height / 2 - 5)
		}
		if(type == TABLE.FORMS.CIRCLE){
			imageStatus.element.x(0 - imageStatus.bookedBGNode.width() / 2)
			imageStatus.element.y(0 - imageStatusRect.height / 2 - 5)
		}
	}

	private snapToGrid(){
		this.element.on('dragend', (e) => {
			this.element.position({
				x: Math.round(this.element.x() / GRID_QUAD) * GRID_QUAD,
				y: Math.round(this.element.y() / GRID_QUAD) * GRID_QUAD
			});
		});
	}

	private setSoonIcon(state: boolean){
		this.imageStatus.setSoon(state);
	}

	rotate(rType: string){
		if(!this.table.rotate){
			return;
		}
		//
		this.table.rotate(rType);
		this.updatePositionImageStatus(TABLE.FORMS.SQUARE);
	}

	changeAppearence(bgColor: string | false, borderColor: string, seatsColor: string | false, opacity? : number){
		const resetToDefaults = () => {
			this.shape.opacity(1);
			this.table.seats.children.forEach(seat => {
				seat.opacity(1);
			});
		}

		resetToDefaults();

		if(bgColor){
			this.shape.fill(bgColor);
		}
		if(borderColor){
			this.shape.stroke(borderColor);
		}
		if(seatsColor){
			this.table.seats.children.forEach(seat => {
				seat.fill(seatsColor);
			});
		}
		if(opacity){
			this.shape.opacity(opacity);
			this.table.seats.children.forEach(seat => {
				seat.opacity(opacity);
			});
		}
	}

	select(){
		this.isSelected = !this.isSelected;
		if(this.isSelected){
			this.changeAppearence(false, COLORS.SELECTED, false);
			this.shape.strokeWidth(4);

			if(this.onSelect){
				this.onSelect(this);
			}
		} else {
			this.deselect();
		}
	}
	
	deselect(){
		this.isSelected = false;
		this.shape.strokeWidth(1);
		if(!this.isActive){
			this.setInactiveAppearence();
			return;
		}
		this.changeAppearence(false, COLORS.BORDER, false);
	}

	setBooked(number: number){
		this.imageStatus.setBooked(number);
	}

	setName(name: string){
		this.imageStatus.setName(name)
	}

	setInactiveAppearence(){
		this.changeAppearence(COLORS.SEATS.INACTIVE, COLORS.SEATS.INACTIVE, COLORS.SEATS.INACTIVE, .5);
		this.setSoonIcon(false);
		this.setBooked(0);
	}

	setActiveAppearence(){
		this.changeAppearence(COLORS.TABLE.FREE.BG, COLORS.BORDER, COLORS.SEATS.ACTIVE);
		this.setSoonIcon(false);
		this.setBooked(0);
	}

	setActive(state: boolean){
		this.isActive = state;
		if(state == false){
			this.setInactiveAppearence();
		}
	}

	setSelectable(state: boolean){
		this.isSelectable = state;
	}

	setStatus(status: string){
		this.status = status;

		this.setSoonIcon(false);

		if(this.isActive == false){
			return
		}

		if(status == STATUSES.FREE){
			this.changeAppearence(COLORS.TABLE.FREE.BG, COLORS.BORDER, COLORS.SEATS.ACTIVE);
		}
		if(status == STATUSES.WAITING){
			this.changeAppearence(COLORS.TABLE.WAITING.BG, COLORS.BORDER, COLORS.SEATS.ACTIVE);
			// this.setSoonIcon(true);
		}
		if(status == STATUSES.DELAY){
			this.changeAppearence(COLORS.TABLE.DELAY.BG, COLORS.BORDER, COLORS.SEATS.ACTIVE);
		}
		if(status == STATUSES.BUSY){
			this.changeAppearence(COLORS.TABLE.BUSY.BG, COLORS.BORDER, COLORS.SEATS.ACTIVE);
		}
		if(status == STATUSES.ENDING){
			this.changeAppearence(COLORS.TABLE.ENDING.BG, COLORS.BORDER, COLORS.SEATS.ACTIVE);
		}
	}
}

export default Table;