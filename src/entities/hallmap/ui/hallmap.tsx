import { FC } from 'react';
import { HallmapContainer } from './styles';
import { HallmapProps } from '../lib/types';
import { useCanvasHallmap } from '../lib/hooks/useCanvasHallmap';

export const Hallmap: FC<HallmapProps> = ({
	setHallmap,
	id = 'hallmap',
	containerId = 'hallmap-container',
	mode = 'static',
	order,
	sendRequestToGetResources = true,
}) => {
	useCanvasHallmap({
		setHallmap,
		id,
		containerId,
		mode,
		order,
		sendRequestToGetResources,
	});

	return <HallmapContainer id={id} />;
};
