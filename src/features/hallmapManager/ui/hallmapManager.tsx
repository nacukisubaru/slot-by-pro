import { Hallmap, selectHallmapSelectedTables } from 'entities/hallmap';
import { FC, useEffect, useState } from 'react';
import { Game } from 'shared/lib/core';
import { HallmapWrapper } from './styles';
import { TMode } from 'entities/hallmap';
import { PlacesNavigation } from 'entities/toolbar/places';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { selectOrderForBooking, updateBookingResources } from 'entities/orders';

interface HallmapTablesProps {
	hallmapId?: string;
	hallmapContainerId?: string;
	mode?: TMode;
	height?: number;
	deactiveTablesOnLoadingResources?: boolean;
}

export const HallmapManager: FC<HallmapTablesProps> = ({
	hallmapId = 'hallmap',
	hallmapContainerId = 'hallmap-container',
	mode = 'static',
	deactiveTablesOnLoadingResources,
}) => {
	const [hallmap, setHallmap] = useState<Game | undefined>();
	const order = useAppSelector(selectOrderForBooking);

	const selectedResources = useAppSelector(selectHallmapSelectedTables);
	const dispatch = useAppDispatch();

	useEffect(() => {
		if (selectedResources.length) {
			const resources = selectedResources.map(resource => resource.id);
			dispatch(updateBookingResources({ resources }));
		}
	}, [selectedResources, dispatch]);

	return (
		<HallmapWrapper id={hallmapContainerId}>
			<PlacesNavigation hallmap={hallmap} />
			<Hallmap
				setHallmap={setHallmap}
				id={hallmapId}
				containerId={hallmapContainerId}
				mode={mode}
				order={order}
				deactiveTablesOnLoadingResources={deactiveTablesOnLoadingResources}
			/>
		</HallmapWrapper>
	);
};
