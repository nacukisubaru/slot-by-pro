import { Game } from 'shared/lib/core';
import { Order } from 'entities/orders';
import { TMode } from '../model/types';
import { Stage } from 'konva/lib/Stage';

export interface HallmapProps {
	setHallmap: (game: Game) => void;
	id?: string;
	containerId?: string;
	mode?: TMode;
	order: Order | null;
	deactiveTablesOnLoadingResources?: boolean;
}

export interface CanvasGameProps
	extends Omit<
		HallmapProps,
		'id' | 'containerId' | 'sendRequestToGetResources'
	> {
	stage: Stage | null;
}

export interface UpdateHallmapTablesProps {
	game: Game | undefined;
	order: Order | null;
	mode?: TMode;
}
