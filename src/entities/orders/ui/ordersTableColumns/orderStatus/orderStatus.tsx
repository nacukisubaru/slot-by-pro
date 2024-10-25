import { Order, statusesMap } from 'entities/orders';
import { FC, useEffect, useState } from 'react';
import { TColorVariant, Typography } from 'shared/ui/typography';

export const OrderStatus: FC<{ order: Order }> = ({ order }) => {
	const [colorText, setColorText] = useState<TColorVariant>('neutral');

	useEffect(() => {
		if (order) {
			switch (order.status) {
				case 'visit_ended':
					setColorText('success');
					break;
				case 'visit_started':
					setColorText('success');
					break;
				case 'cancelled':
					setColorText('danger');
					break;
				default:
					setColorText('neutral');
					break;
			}
		}
	}, [order]);

	return (
		<Typography colorVariant={colorText} pointer={true}>
			{statusesMap.get(order.status)}
		</Typography>
	);
};
