import * as PIXI from 'pixi.js';
import { FONT, GRID_QUAD, MAX_SCALE, MIN_SCALE, MODES, SQUARE_ROTATION, STATUSES, TABLE } from './constants';
import { gsap } from 'gsap';
import * as Konva from 'konva';
import Table from './table/table';
import Zone from './zone';
import { GameConstructorParams, TSize } from './types';
import { HallmapTable } from 'entities/hallmap';


const loadImages = () => {
	const urls = {
		iconClock: 'bg/bg.jpg',
		bgMob: 'bg/bg-mob.jpg',
		car: 'cars/black.png',
	}

	let assets = {};

	for (const key in urls) {
		let imageObj = new Image();
		imageObj.src = urls[key];

		assets[key] = imageObj;
	}

	return assets;
}

export const assets = loadImages();

export class Game {
	resources: Table[] = [];
	resourcesMap = new Map();
	zones: Zone[] = [];
	onReady: (this: Game) => void;
	private mode = '';
	private backgroundImage: Konva.Image;

	private layer: Konva.Layer;
	private stage: Konva.Stage;
	private tables: HallmapTable[] = [];

	constructor({ onReady, stage, tables }: GameConstructorParams) {
		this.onReady = onReady;
		this.stage = stage;
		this.tables = tables;
		this.init();
		this.scaling();
		this.setMode(MODES.EDITOR);
		console.log(this);
		this.resize();
		// this.setBg(assets.car);
	}

	getStageContent() {
		return this.stage.content;
	}

	resize() {
		window.addEventListener('resize', () => {
			this.stage.width(window.innerWidth - 20);
			this.stage.height(window.innerHeight);
			// Обновите позиции или размеры других элементов, если это необходимо
			this.layer.batchDraw(); // Перерисовка слоя для применения изменений
		});
	}

	findTablesByPlace(place: number) {
		return this.resourcesMap.get(place);
	}

	focusOnTablesByPlace(place: number) {
		const places = this.findTablesByPlace(place);
		console.log({places})
		if (places) {
			this.focusOnTables(places);
		}
	}

	getTablesBounds(resources: Table[]) {
		let minX = Infinity, minY = Infinity, maxX = 0, maxY = 0;

		// Перебор всех столов для вычисления границ
		resources.forEach(table => {
			const tableElement = table.element;
			minX = Math.min(minX, tableElement.x());
			minY = Math.min(minY, tableElement.y());
			maxX = Math.max(maxX, tableElement.x() + table.shape.width() * this.stage.scaleX());
			maxY = Math.max(maxY, tableElement.y() + table.shape.height() * this.stage.scaleY());
		});

		return { minX, minY, maxX, maxY };
	}

	// Функция для фокусировки камеры на столах
	focusOnTables(resources: Table[]) {
		const bounds = this.getTablesBounds(resources);
		const width = bounds.maxX - bounds.minX;
		const height = bounds.maxY - bounds.minY;

		// Масштабирование и центрирование
		const scaleX = this.stage.width() / width;
		const scaleY = this.stage.height() / height;

		const scale = Math.min(scaleX, scaleY) * 0.7;

		this.stage.scale({ x: scale, y: scale });

		this.stage.position({
			x: this.stage.width() / 2 - (bounds.minX + width / 2) * scale,
			y: this.stage.height() / 2 - (bounds.minY + height / 2) * scale
		});

		this.layer.batchDraw();
	}


	private init() {
		//this.onAssetsLoad();
		this.createTables();

		if (this.onReady) {
			this.onReady(this)
		}
	}

	private initStage() {
		//this.stage = stage;

		const layer = new Konva.Layer();
		this.layer = layer;
		this.stage.add(layer);

		layer.draw();
	}

	private initBg() {
		const bg = new Konva.Image({
			x: 0,
			y: 0,
		});
		this.backgroundImage = bg;
		this.layer.add(bg)
	}

	private scaling() {
		window.addEventListener('wheel', (e) => {
			e.preventDefault()

			let deltaY = e.deltaY;

			if (deltaY < 0) {
				deltaY = -100;
			}
			if (deltaY > 0) {
				deltaY = 100;
			}

			const scaleFactor = deltaY * -0.01;

			if (this.stage.scaleX() >= MAX_SCALE && deltaY < 0) {
				this.stage.scaleX(MAX_SCALE);
				return
			}
			if (this.stage.scaleX() <= MIN_SCALE && deltaY > 0) {
				this.stage.scaleX(MIN_SCALE);
				return
			}

			this.stage.scaleX(this.stage.scaleX() + scaleFactor * .05);
			this.stage.scaleY(this.stage.scaleY() + scaleFactor * .05);

		}, { passive: false })
	}

	private createTables() {
		this.initStage();
		this.initBg();

		this.tables.map((table) => {
			const form = table.resourceType.form;
			const capacity = table.resourceType.capacity;
			const name = table.resource.name;
			const size: TSize = table.resourceType.size;

			//To do позже разобраться
			//const booked = table.resourceType.;

			const isActive = table.resource.is_active;
			//TO DO позже вернутся к зонам
			const place = table.resource.place;

			let coord: { x: number, y: number } = {
				x: 0,
				y: 0
			};

			if (table.config && table.config.x) {
				coord.x = table.config.x;
			}

			if (table.config && table.config.y) {
				coord.y = table.config.y;
			}

			const tableSizes = TABLE.SIZES;

			if (coord.x || coord.y) {
				const newTable = this.addTable({
					form,
					capacity,
					name,
					size: tableSizes[size],
					booked: 0
				});
				//console.log({width: newTable})
				newTable.element.x(coord.x);
				newTable.element.y(coord.y);
				newTable.isActive = isActive;

				const tables = this.resourcesMap.get(place);
				if (tables) {
					this.resourcesMap.set(place, [newTable, ...tables]);
				} else {
					this.resourcesMap.set(place, [newTable]);
				}
				//tablesList.push(newTable);
			}
		})

		console.log({map: this.resourcesMap})

		const t4 = [this.resources[4], this.resources[5],this.resources[6]];

		//this.focusOnSquares(t4);
		this.focusOnTables(t4);
		
	}

	private onAssetsLoad() {

		this.initStage();
		this.initBg();

		const t1 = this.addTable({
			form: TABLE.FORMS.SQUARE,
			capacity: 2,
			name: 's2',
			booked: 4,
			size: TABLE.SIZES.S,
		});
		t1.setStatus(STATUSES.FREE);
		t1.isActive = false;
		t1.element.y(-500);
		t1.setInactiveAppearence();

		t1.onClick = () => {
			console.log('click handler');
		}
		t1.onUpdate = () => {
			console.log('position update');
		}

		const t2 = this.addTable({
			form: TABLE.FORMS.SQUARE,
			capacity: 4,
			name: 's4',
			booked: 2,
			size: TABLE.SIZES.S,
		});
		t2.setStatus(STATUSES.WAITING);
		t2.element.x(100);
		t2.element.y(-500);
		t2.setSelectable(false);

		const t3 = this.addTable({
			form: TABLE.FORMS.SQUARE,
			capacity: 4,
			name: 'm4',
			booked: 2,
			size: TABLE.SIZES.M,
		});

		t3.setStatus(STATUSES.DELAY);
		t3.element.x(0);
		t3.element.y(-400);
		t3.isActive = false;

		const t4 = this.addTable({
			form: TABLE.FORMS.SQUARE,
			capacity: 6,
			name: 'm6',
			booked: 2,
			size: TABLE.SIZES.M
		});
		t4.setStatus(STATUSES.BUSY);
		t4.element.x(100);
		t4.element.y(-400);

		const t5 = this.addTable({
			form: TABLE.FORMS.SQUARE,
			capacity: 6,
			name: 'l6',
			booked: 2,
			size: TABLE.SIZES.L,
		});
		t5.setStatus(STATUSES.ENDING);
		t5.element.y(-300);

		const t6 = this.addTable({
			form: TABLE.FORMS.SQUARE,
			capacity: 8,
			name: 'l8',
			booked: 5,
			size: TABLE.SIZES.L,
		});
		t6.isSelectable = false;
		t6.setStatus(STATUSES.WAITING);
		t6.element.y(-300);
		t6.element.x(150);

		const t71 = this.addTable({
			form: TABLE.FORMS.SQUARE,
			capacity: 10,
			name: 'l10',
			booked: 5,
			size: TABLE.SIZES.L,
			rotation: SQUARE_ROTATION.VERTICAL
		});
		t71.element.y(-300);
		t71.element.x(350);

		const t72 = this.addTable({
			form: TABLE.FORMS.SQUARE,
			capacity: 8,
			name: 'xl8',
			booked: 5,
			size: TABLE.SIZES.XL,
		});
		t72.element.y(-200);
		window.tXl8 = t72;

		const t73 = this.addTable({
			form: TABLE.FORMS.SQUARE,
			capacity: 10,
			name: 'xl10',
			booked: 5,
			size: TABLE.SIZES.XL,
		});
		t73.element.y(-200);
		t73.element.x(200);

		const t74 = this.addTable({
			form: TABLE.FORMS.SQUARE,
			capacity: 12,
			name: 'xl12',
			booked: 5,
			size: TABLE.SIZES.XL,
			isSelectable: false,
			isActive: false,
		});
		t74.element.y(-200);
		t74.element.x(450);

		this.stage.y(500)

		const t7 = this.addTable({
			form: TABLE.FORMS.QUAD,
			capacity: 4,
			name: 1,
			booked: 4,
			size: TABLE.SIZES.L,
		});
		t7.setStatus(STATUSES.WAITING);
		t7.setName('1010');
		t7.setBooked(3);
		t7.element.x(50)
		t7.element.y(200)

		const t8 = this.addTable({
			form: TABLE.FORMS.QUAD,
			capacity: 8,
			name: 1,
			booked: 4,
			size: TABLE.SIZES.L,
		});
		t8.setStatus(STATUSES.WAITING);
		t8.setName('1011');
		t8.element.x(200);
		t8.element.y(200)

		const t9 = this.addTable({
			form: TABLE.FORMS.QUAD,
			capacity: 12,
			name: 1,
			booked: 4,
			size: TABLE.SIZES.L,
		});
		t9.setStatus(STATUSES.WAITING);
		t9.setName('1012');
		t9.element.x(350);
		t9.element.y(200)

		// circle
		const t10 = this.addTable({
			form: TABLE.FORMS.CIRCLE,
			capacity: 2,
			name: 1,
			booked: 4,
			size: TABLE.SIZES.S
		});
		t10.setName('s2');
		t10.element.x(100);
		t10.element.y(400);
		t10.setStatus(STATUSES.WAITING);


		const t11 = this.addTable({
			form: TABLE.FORMS.CIRCLE,
			capacity: 3,
			name: 1,
			booked: 4,
			size: TABLE.SIZES.S
		});
		t11.setName('s3');
		t11.element.x(200);
		t11.element.y(400);
		t11.setStatus(STATUSES.WAITING);

		const t12 = this.addTable({
			form: TABLE.FORMS.CIRCLE,
			capacity: 4,
			name: 1,
			booked: 4,
			size: TABLE.SIZES.S
		});
		t12.setName('s4');
		t12.element.x(300);
		t12.element.y(400);
		t12.setStatus(STATUSES.WAITING);
		//
		const t13 = this.addTable({
			form: TABLE.FORMS.CIRCLE,
			capacity: 3,
			name: 1,
			booked: 4,
			size: TABLE.SIZES.M
		});
		t13.setName('m3');
		t13.element.x(100);
		t13.element.y(500);
		t13.setStatus(STATUSES.WAITING);

		const t14 = this.addTable({
			form: TABLE.FORMS.CIRCLE,
			capacity: 4,
			name: 1,
			booked: 4,
			size: TABLE.SIZES.M
		});
		t14.setName('m4');
		t14.element.x(250);
		t14.element.y(500);
		t14.setStatus(STATUSES.WAITING);

		const t15 = this.addTable({
			form: TABLE.FORMS.CIRCLE,
			capacity: 5,
			name: 1,
			booked: 4,
			size: TABLE.SIZES.M
		});
		t15.setName('m5');
		t15.element.x(400);
		t15.element.y(500);
		t15.setStatus(STATUSES.WAITING);

		const t16 = this.addTable({
			form: TABLE.FORMS.CIRCLE,
			capacity: 6,
			name: 1,
			booked: 4,
			size: TABLE.SIZES.M
		});
		t16.setName('m6');
		t16.element.x(550);
		t16.element.y(500);
		t16.setStatus(STATUSES.WAITING);
		//
		const t17 = this.addTable({
			form: TABLE.FORMS.CIRCLE,
			capacity: 4,
			name: 1,
			booked: 4,
			size: TABLE.SIZES.L
		});
		t17.setName('l4');
		t17.element.x(100);
		t17.element.y(600);
		t17.setStatus(STATUSES.WAITING);

		const t18 = this.addTable({
			form: TABLE.FORMS.CIRCLE,
			capacity: 5,
			name: 1,
			booked: 4,
			size: TABLE.SIZES.L
		});
		t18.setName('l6');
		t18.element.x(250);
		t18.element.y(600);
		t18.setStatus(STATUSES.WAITING);

		const t19 = this.addTable({
			form: TABLE.FORMS.CIRCLE,
			capacity: 6,
			name: 1,
			booked: 4,
			size: TABLE.SIZES.L
		});
		t19.setName('l6');
		t19.element.x(400);
		t19.element.y(600);
		t19.setStatus(STATUSES.WAITING);

		const t20 = this.addTable({
			form: TABLE.FORMS.CIRCLE,
			capacity: 8,
			name: 1,
			booked: 4,
			size: TABLE.SIZES.L
		});
		t20.setName('l8');
		t20.element.x(550);
		t20.element.y(600);
		t20.setStatus(STATUSES.WAITING);
		//
		const t21 = this.addTable({
			form: TABLE.FORMS.CIRCLE,
			capacity: 6,
			name: 1,
			booked: 4,
			size: TABLE.SIZES.XL
		});
		t21.setName('xl6');
		t21.element.x(100);
		t21.element.y(750);
		t21.setStatus(STATUSES.WAITING);

		const t22 = this.addTable({
			form: TABLE.FORMS.CIRCLE,
			capacity: 8,
			name: 1,
			booked: 4,
			size: TABLE.SIZES.XL
		});
		t22.setName('xl8');
		t22.element.x(250);
		t22.element.y(750);
		t22.setStatus(STATUSES.WAITING);

		const t23 = this.addTable({
			form: TABLE.FORMS.CIRCLE,
			capacity: 10,
			name: 1,
			booked: 4,
			size: TABLE.SIZES.XL
		});
		t23.setName('xl10');
		t23.element.x(400);
		t23.element.y(750);
		t23.setStatus(STATUSES.WAITING);

		const t24 = this.addTable({
			form: TABLE.FORMS.CIRCLE,
			capacity: 12,
			name: 1,
			booked: 4,
			size: TABLE.SIZES.XL
		});
		t24.setName('xl12');
		t24.element.x(550);
		t24.element.y(750);
		t24.setStatus(STATUSES.WAITING);


		const t25 = this.addTable({
			form: TABLE.FORMS.CIRCLE,
			capacity: 2,
			name: 'm7!!!',
			booked: 0,
			size: TABLE.SIZES.M,
			status: 'ending',
		});
		t25.element.x(700);
		t25.element.y(750);



		const z1 = this.addZone([t1, t2, t4, t6,], '#E9F6DB');
		const z2 = this.addZone([t3], 'pink');

		this.removeZones([z1.id, z2.id]);

		const z3 = this.addZone([t1, t2, t4, t14, t9, t21, t17, t18, t7, t12, t11], 'limegreen');


		window.game = this;
	}

	setBg(image: Image) {
		this.backgroundImage.image(image);
	}

	setScale(factor: number) {
		this.stage.scaleX(factor);
		this.stage.scaleY(factor);
	}

	setMode(state: string) {
		this.mode = state;
		this.deselect();

		if (state == MODES.STATIC) {
			this.resources.forEach(table => {
				table.draggable = false;
				if (!table.isActive) {
					table.setActive(false);
				}
				table.canSelect = false;
				table.setStatus(table.status);
				table.setBooked(table.options.booked);
			});
			this.zones.forEach(zone => zone.show());
		}
		if (state == MODES.EDITOR) {

			this.resources.forEach(table => {
				table.draggable = true
				if (!table.isActive) {
					table.setActive(false);
				}
				else {
					table.setActiveAppearence();
				}
				table.canSelect = true;
			});
			this.zones.forEach(zone => zone.show());

		}
		if (state == MODES.SELECT) {
			this.resources.forEach(table => {
				table.draggable = false;
				table.setActiveAppearence();
				if (table.isActive == false) {
					table.setInactiveAppearence();
				}

				if (table.isSelectable == false) {
					table.setInactiveAppearence();
				}

				table.canSelect = true;
			});
			this.zones.forEach(zone => zone.hide());
		}
	}

	attachEvents(table: Table) {
		table.element.on('click', () => {
			if (this.mode == MODES.SELECT) {
				if (!table.isSelectable || !table.isActive) {
					table.deselect();
					table.setInactiveAppearence();
				}

			}
		})
	}

	selectResources(resources: Table[]) {
		for (let i = 0; i < resources.length; i++) {
			resources[i].select();
		}
	}

	deselect() {
		for (let i = 0; i < this.resources.length; i++) {
			this.resources[i].deselect();
		}
	}

	addZone(tables: Table[], color: string, title: string) {
		const zone = new Zone(tables, color, title);
		this.zones.push(zone);

		return zone;
	}

	removeZones(ids: number[]) {
		const selected = this.zones.filter(z => {
			return ids.find(zoneId => zoneId == z.id);
		});
		selected.forEach(selectedZone => selectedZone.remove());
		this.zones = this.zones.filter((z) => !selected.includes(z));
	}
	addTable(options = {}) {
		const table = new Table(options);
		this.resources.push(table);
		this.layer.add(table.element);
		this.attachEvents(table);
		this.setMode(this.mode);
		return table;
	}
}


export default Game;
