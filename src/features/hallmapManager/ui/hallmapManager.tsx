import { Hallmap, selectHallmapSelectedTables } from 'entities/hallmap';
import { FC, useEffect, useState } from 'react';
import { Game } from 'shared/lib/core';
import { HallmapWrapper } from './styles';
import { TMode } from 'entities/hallmap';
import { PlacesNavigation } from 'entities/toolbar/places';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { selectOrderDetail, updateBookingResources } from 'entities/orders';

interface HallmapTablesProps {
	hallmapId?: string;
	hallmapContainerId?: string;
	mode?: TMode;
	height?: number;
	sendRequestToGetResources?: boolean;
}

export const HallmapManager: FC<HallmapTablesProps> = ({
	hallmapId = 'hallmap',
	hallmapContainerId = 'hallmap-container',
	mode = 'static',
	sendRequestToGetResources = true,
}) => {
	const [hallmap, setHallmap] = useState<Game | undefined>();
	const order = useAppSelector(selectOrderDetail);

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
			<PlacesNavigation
                hallmap={hallmap}
				sendRequestToGetPlaces={sendRequestToGetResources}
			/>
			<Hallmap
				setHallmap={setHallmap}
				id={hallmapId}
				containerId={hallmapContainerId}
				mode={mode}
				order={order}
				sendRequestToGetResources={sendRequestToGetResources}
			/>
		</HallmapWrapper>
	);
};
