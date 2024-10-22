import { FC } from 'react';
import { Typography } from 'shared/ui/typography';
import { MarginBottom, CardContent } from './styles';

export const OrderDateHeader: FC<{ date: string }> = ({ date }) => {
	return (
		<MarginBottom>
			<CardContent>
				<Typography
					colorVariant="main"
					isBold={true}
					id={`date-header-${date}`}
					mode="large"
				>
					{date}
				</Typography>
			</CardContent>
		</MarginBottom>
	);
};
