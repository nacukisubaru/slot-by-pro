import { HallmapTable } from "entities/hallmap";
import * as Konva from 'konva';

export type TSize = 'S' | 'M' | 'L' | 'XL';

export interface GameConstructorParams {
	onReady: () => void
	stage: Konva.default.stage
	tables: HallmapTable[]
}