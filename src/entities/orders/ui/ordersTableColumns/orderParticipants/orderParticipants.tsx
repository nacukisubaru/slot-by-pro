import { Order } from 'entities/orders/model/types';
import { FC } from 'react';
import { Typography } from 'shared/ui/typography';
import guests from 'assets/icons/Guests.svg';

export const OrderParticipants: FC<{ order: Order }> = ({ order }) => {
	return (
		<Typography
			icon={{ src: guests, align: 'end', size: 'small' }}
			pointer={true}
			style={{ minWidth: '24px' }}
		>
			{order.participants_count}
		</Typography>
	);
};
