import { useState } from 'react';
import { Game } from 'shared/lib/core';
import { Hallmap } from 'entities/hallmap';
import { DashboardContainer } from 'widgets/dashboardContainer';

export const HallmapEditor = () => {
	const [, setHallmap] = useState<Game | undefined>();

	return (
		<DashboardContainer>
			<Hallmap setHallmap={setHallmap} mode="editor" order={null} />
		</DashboardContainer>
	);
};
