import { DashboardContainer } from 'widgets/dashboardContainer';
import { HallmapEventDashboard } from 'widgets/hallmapEventDashboard';
import { TimeLine } from 'widgets/timeLine';

export const HomePage = () => {
	return (
		<DashboardContainer fetchTimeslotsOnInit={false}>
			<TimeLine />
			<HallmapEventDashboard />
		</DashboardContainer>
	);
};
