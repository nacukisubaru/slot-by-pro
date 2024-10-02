import { MAP_SCALES } from './constants';
import gsap from 'gsap';
import Table from './table/table';
import { Stage } from 'konva/lib/Stage';

export default class Controls {
	stage;
	private scales = MAP_SCALES;
	private currentScaleIndex = 1;
	private isAlreadyScaling = false;
	private tl = gsap.timeline();
	private boundingBox = {
		maxX: 0,
		maxY: 0,
		extraX: 0,
		extraY: 0,
	};

	private tables: Table[] | undefined;

	constructor(stage: Stage) {
		this.tables;
		this.stage = stage;
		this.setScale(1);
		this.initBoundingBox();
	}

	initialize(tables: Table[]) {
		this.tables = tables;
	}

	scaling(e: any) {
		if (this.isAlreadyScaling) {
			return;
		}

		let deltaY = e.evt.deltaY;

		deltaY > 0 ? (deltaY = 1) : (deltaY = -1);
		this.currentScaleIndex += deltaY;

		if (this.currentScaleIndex > this.scales.length - 1) {
			this.currentScaleIndex = this.scales.length - 1;
			return;
		}
		if (this.currentScaleIndex < 0) {
			this.currentScaleIndex = 0;
			return;
		}

		this.scaleTo(this.scales[this.currentScaleIndex]);
	}

	private initBoundingBox() {
		// const { extraX, extraY } = this.boundingBox;

		this.stage.on('dragmove', () => {
			const bb = {
				maxX: this.boundingBox.maxX,
				maxY: this.boundingBox.maxY,
			};

			if (this.stage.x() > bb.maxX) {
				this.stage.x(bb.maxX);
			}
			if (this.stage.x() < -bb.maxX) {
				this.stage.x(-bb.maxX);
			}
			if (this.stage.y() > bb.maxY + window.innerHeight / 2) {
				this.stage.y(bb.maxY + window.innerHeight / 2);
			}
			if (this.stage.y() < -bb.maxY) {
				this.stage.y(-bb.maxY);
			}
		});
	}

	getBoundingBox() {
		return this.boundingBox;
	}

	checkBoundings(x: number, y: number) {
		const absX = Math.abs(x);
		const absY = Math.abs(y);
		const bbBox = this.boundingBox;

		const xMoreThenMax = absX > bbBox.maxX;
		const yMoreThenMax = absY > bbBox.maxY;
		// console.log(this.boundingBox);
		//console.log(this.boundingBox, absX, absY);
		if (xMoreThenMax) {
			this.updateBoundingBox(absX);
		}
		if (yMoreThenMax) {
			this.updateBoundingBox(undefined, absY);
		}
	}

	updateBoundingBox(maxX?: number, maxY?: number) {
		if (maxX) {
			this.boundingBox.maxX = maxX;
		}
		if (maxY) {
			this.boundingBox.maxY = maxY;
		}
	}

	setScale(factor: number) {
		this.stage.scaleX(factor);
		this.stage.scaleY(factor);
	}

	scaleTo(factor: number) {
		this.tl.to(this.stage, {
			duration: 0.5,
			scaleX: factor,
			scaleY: factor,
			onStart: () => {
				this.isAlreadyScaling = true;
			},
			onComplete: () => {
				this.isAlreadyScaling = false;
			},
		});
	}
}
