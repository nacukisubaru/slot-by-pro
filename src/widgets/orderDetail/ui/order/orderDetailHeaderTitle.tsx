import { Typography } from 'shared/ui/typography';
import { FC } from 'react';
import { OrderDetailHeaderTitleProps } from '../types';
import { useOrderDetailHeaderTitle } from 'widgets/orderDetail/lib/hooks/useOrderDetailHeaderTitle';

export const OrderDetailHeaderTitle: FC<OrderDetailHeaderTitleProps> = ({
	order,
	variant,
}) => {
	const { iconSrc, title } = useOrderDetailHeaderTitle(order);
	const color = variant === 'default' ? 'main' : 'white';

	return (
		<Typography
			colorVariant={color}
			icon={{
				src: iconSrc,
				size: 'medium',
			}}
		>
			{title}
		</Typography>
	);
};
