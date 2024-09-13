import { HallmapTable } from "entities/hallmap";
import * as Konva from 'konva';
import Table from "./table/table";

export type TSize = 'S' | 'M' | 'L' | 'XL';

export interface GameConstructorParams {
	onReady?: () => void
	onSelectTable?: (table: Table) => void
	onDeselectTable?: (table: Table) => void
	onConflictTable?: (table: Table) => void
	stage: Konva.default.Stage
	tables: HallmapTable[]
}

type emptyIcon = '';
export type icon = 'iconTimer' | 'iconPerson' | emptyIcon;