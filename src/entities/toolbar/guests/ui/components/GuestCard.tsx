import { FC, useEffect, useState } from 'react';
import { formatTime } from 'shared/lib/time';
import { BasicCard } from 'shared/ui/cards/basicCard';
import { GuestsIcon } from 'shared/ui/icons/guests';
import { TimeIcon } from 'shared/ui/icons/time';
import { Truncate } from 'shared/ui/truncate';

import {
	CardContainer,
	CardContent,
	CardInfo,
	Icon,
	TimeContent,
	TimeText,
	Title,
} from '../styles/card';
import { GuestsCardProps } from '../types/components';
import { OrderResources, State } from 'entities/orders';
import { MenComingIcon } from 'shared/ui/icons/menComing';
import { TimerIcon } from 'shared/ui/icons/timer/timer';
import { Tooltip } from 'shared/ui/tooltip';
import { Flex } from 'shared/ui/flex';
import { OrderConfirm } from 'entities/orders/ui/ordersTableColumns/orderConfirm/orderConfirm';

export const GuestsCard: FC<GuestsCardProps> = ({ select, order, id }) => {
	const [visitStart, setVisitStart] = useState('');
	const [visitEnd, setVisitEnd] = useState('');

	const selectCardId = () => {
		select && select(order.id);
	};

	useEffect(() => {
		const start = formatTime({ time: order.appointment?.dt_start });
		const end = formatTime({ time: order.appointment?.dt_end });
		if (start && end) {
			setVisitStart(start.time);
			setVisitEnd(end.time);
		}
	}, [order]);

	return (
		<CardContainer id={id}>
			<BasicCard>
				<CardContent onClick={selectCardId}>
					<CardInfo>
						<Flex $justify="space-between">
							<Title>
								<Truncate>{order.person.name}</Truncate>
							</Title>
							<OrderConfirm order={order} mode="small" />
						</Flex>
						<Flex $justify="space-between" $cursor="pointer">
							<TimeContent>
								<TimeIcon size="verySmall" />
								<TimeText>
									{visitStart} - {visitEnd}
								</TimeText>
								<Icon>
									<GuestsIcon size="verySmall" />
								</Icon>
								<TimeText>{order.participants_count}</TimeText>
								{order.state === State.WAITING && (
									<Tooltip label="Гость скоро придёт">
										<MenComingIcon size="verySmall" />
									</Tooltip>
								)}
								{order.state === State.EXCEEDING && (
									<Tooltip label="Гость сидит дольше">
										<TimerIcon size="verySmall" />
									</Tooltip>
								)}
							</TimeContent>
							<OrderResources order={order} row />
						</Flex>
					</CardInfo>
				</CardContent>
			</BasicCard>
		</CardContainer>
	);
};
