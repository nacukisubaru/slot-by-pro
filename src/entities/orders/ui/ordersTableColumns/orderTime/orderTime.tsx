import { Order } from 'entities/orders/model/types';
import { FC, useEffect, useState } from 'react';
import { formatTime } from 'shared/lib/time';
import { Typography } from 'shared/ui/typography';
import timeIcon from 'assets/icons/time-icon.svg';
import timeIconBlack from 'assets/icons/time-icon-black.svg';
import { useOrderState } from 'entities/orders/lib/hooks/order/useOrderState';
import { Flex } from 'shared/ui/flex';
import { TimeWrapper } from './styles';

export const OrderTime: FC<{ order: Order }> = ({ order }) => {
	const [time, setTime] = useState('');
	const { isVisitProgress, isVisitEnd } = useOrderState(order);

	const visitStart = order.appointment?.dt_visit_start
		? formatTime({ time: order.appointment.dt_visit_start })
		: null;
	const visitEnd = order.appointment?.dt_visit_end
		? formatTime({ time: order.appointment.dt_visit_end })
		: null;

	const endTime = order.dt_end ? formatTime({ time: order.dt_end }) : null;

	useEffect(() => {
		const startTime = formatTime({ time: order.dt_start });
		const endTime = formatTime({ time: order.dt_end });
		if (startTime && endTime) {
			setTime(`${startTime.time} - ${endTime.time}`);
		}
	}, [order]);

	if (isVisitProgress && visitStart && endTime) {
		return (
			<Flex $alignItems="center" $wrap="nowrap">
				<TimeWrapper>
					<Typography
						icon={{
							src: timeIconBlack,
							align: 'center',
							size: 'small',
						}}
						pointer={true}
					>
						{visitStart?.time}
					</Typography>
				</TimeWrapper>
				<span style={{ whiteSpace: 'nowrap' }}>&nbsp;-&nbsp;</span>
				<Typography pointer={true}>{endTime?.time}</Typography>
			</Flex>
		);
	}

	if (isVisitEnd && visitStart && visitEnd) {
		return (
			<TimeWrapper>
				<Flex $alignItems="center" $wrap="nowrap" $width="fit-content">
					<Typography
						icon={{
							src: timeIconBlack,
							align: 'center',
							size: 'small',
						}}
						pointer={true}
					>
						{visitStart?.time}
					</Typography>
					<span style={{ whiteSpace: 'nowrap' }}>&nbsp;-&nbsp;</span>
					<Typography pointer={true}>{visitEnd?.time}</Typography>
				</Flex>
			</TimeWrapper>
		);
	}

	return (
		<Typography
			style={{ whiteSpace: 'nowrap' }}
			icon={{ src: timeIcon, align: 'center', size: 'small' }}
			pointer={true}
		>
			{time}
		</Typography>
	);
};
