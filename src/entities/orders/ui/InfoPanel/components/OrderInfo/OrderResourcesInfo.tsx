import { Typography } from 'shared/ui/typography';

import { TextCard } from 'shared/ui/cards/textCard';
import { MarginBottom, TablesList } from './styles';
import { Fragment } from 'react/jsx-runtime';
import { FC } from 'react';
import { Appointment } from 'entities/orders';

import lock from 'assets/icons/lock.svg';
import lockOpen from 'assets/icons/lock-open.svg';
import { Img } from 'shared/ui/imgStyledComponent';
import { Flex } from 'shared/ui/flex';

export const OrderResourcesInfo: FC<{ appointment?: Appointment }> = ({
	appointment,
}) => {
	return (
		<Fragment>
			{appointment?.resources && (
				<MarginBottom>
					<Flex $alignItems="center" $justify="row" style={{ marginBottom: '8px' }}>
						<Typography mode="small" style={{ marginRight: '4px' }}>Столы</Typography>
						{appointment.hold_resources ? (
							<Img src={lock} $size="verySmall" />
						) : (
							<Img src={lockOpen} $size="verySmall" />
						)}
					</Flex>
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
