import { MAP_SCALES } from "./constants";
import gsap from 'gsap';
import Table from "./table/table";

export default class Controls {
	stage
	private scales = MAP_SCALES;
	private currentScaleIndex = 1;
	private isAlreadyScaling = false;
	private tl = gsap.timeline();
	private boundingBox = {
		maxX: 1000,
		maxY: 1000,
		extraX: window.innerWidth / 2,
		extraY: window.innerHeight / 2,
	};

	private tables: Table[];

	constructor(stage: Konva.Stage) {
		this.stage = stage;
		// this.scaling();
		this.setScale(1);
		this.initBoundingBox();
	}

	initialize(tables: Table[]){
		this.tables = tables;

		
	}

	scaling(e: any) {
		if (this.isAlreadyScaling) {
			return;
		}

		let deltaY = e.evt.deltaY

		deltaY > 0 ? deltaY = 1 : deltaY = -1;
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

	private initBoundingBox(){
		const {extraX, extraY} = this.boundingBox;

		this.stage.on('dragmove', () => {
			const bb = {maxX: this.boundingBox.maxX + extraX, maxY: this.boundingBox.maxY + extraY};

			if(this.stage.x() > bb.maxX){
				this.stage.x(bb.maxX);
			}
			if(this.stage.x() < -bb.maxX){
				this.stage.x(-bb.maxX);
			}

			if(this.stage.y() > bb.maxY){
				this.stage.y(bb.maxY);
			}
			if(this.stage.y() < -bb.maxY){
				this.stage.y(-bb.maxY);
			}
		});
	}

	getBoundingBox(){
		return this.boundingBox;
	}

	updateBoundingBox(maxX?: number, maxY?: number){
		if(maxX){
			this.boundingBox.maxX = maxX;
		}
		if(maxY){
			this.boundingBox.maxY = maxY;
		}
	}

	setScale(factor: number) {
		this.stage.scaleX(factor)
		this.stage.scaleY(factor)
	}

	scaleTo(factor: number) {
		this.tl.to(this.stage, {
			duration: 0.5, scaleX: factor, scaleY: factor,
			onStart: () => {
				this.isAlreadyScaling = true;
			},
			onComplete: () => {
				this.isAlreadyScaling = false
			},
		})
	}
}