import { Typography, withTypographyContainer } from 'shared/ui/typography';

import { TextCard } from 'shared/ui/cards/textCard';
import { MarginBottom, TablesList } from './styles';
import { Fragment } from 'react/jsx-runtime';
import { FC } from 'react';
import { Appointment } from 'entities/orders';

export const OrderResourcesInfo: FC<{ appointment?: Appointment }> = ({
	appointment,
}) => {
	const EnhancedTypography = withTypographyContainer(Typography);
	return (
		<Fragment>
			{appointment?.resources && (
				<MarginBottom>
					<EnhancedTypography mode="small">Стол</EnhancedTypography>
					<TablesList>
						{appointment?.resources?.map(resource => {
							return (
								<TextCard key={resource.id}>
									{resource.name}
								</TextCard>
							);
						})}
					</TablesList>
				</MarginBottom>
			)}
		</Fragment>
	);
};
