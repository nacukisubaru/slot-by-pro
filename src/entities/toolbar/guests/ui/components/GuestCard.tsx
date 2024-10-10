import { FC, useEffect, useState } from 'react';
import { formatTime } from 'shared/lib/time';
import { BasicCard } from 'shared/ui/cards/basicCard';
import { GuestsIcon } from 'shared/ui/icons/guests';
import { TimeIcon } from 'shared/ui/icons/time';
import { Truncate } from 'shared/ui/truncate';
import { TableButton } from '../buttons/tableButton';

import {
	CardContainer,
	CardContent,
	CardInfo,
	Icon,
	TablesList,
	TimeContent,
	TimeText,
	Title,
} from '../styles/card';
import { GuestsCardProps } from '../types/components';
import { State } from 'entities/orders';
import { MenComingIcon } from 'shared/ui/icons/menComing';
import { TimerIcon } from 'shared/ui/icons/timer/timer';
import { Tooltip } from 'shared/ui/tooltip';
import { Flex } from 'shared/ui/flex';
import { useGuestTables } from '../../lib/hooks/useGuestTables';

export const GuestsCard: FC<GuestsCardProps> = ({
	id,
	guestName,
	guestVisit,
	guestQuantity,
	tables,
	select,
	orderState,
}) => {
	const [visitStart, setVisitStart] = useState('');
	const [visitEnd, setVisitEnd] = useState('');

	const { isOverflowTables, overflowTablesCount, showAllTables, showTables } =
		useGuestTables(tables);

	const selectCardId = () => {
		select && select(id);
	};

	useEffect(() => {
		const start = formatTime({ time: guestVisit.visitStart });
		const end = formatTime({ time: guestVisit.visitEnd });
		if (start && end) {
			setVisitStart(start.time);
			setVisitEnd(end.time);
		}
	}, [guestVisit.visitStart, guestVisit.visitEnd]);

	return (
		<CardContainer>
			<BasicCard>
				<CardContent onClick={selectCardId}>
					<CardInfo>
						<div>
							<Title>
								<Truncate>{guestName}</Truncate>
							</Title>
						</div>
						<Flex $justify="space-between" $cursor="pointer">
							<TimeContent>
								<TimeIcon size="verySmall" />
								<TimeText>
									{visitStart} - {visitEnd}
								</TimeText>
								<Icon>
									<GuestsIcon size="verySmall" />
								</Icon>
								<TimeText>{guestQuantity}</TimeText>
								{orderState === State.WAITING && (
									<Tooltip label="Гость скоро придёт">
										<MenComingIcon size="verySmall" />
									</Tooltip>
								)}
								{orderState === State.EXCEEDING && (
									<Tooltip label="Гость сидит дольше">
										<TimerIcon size="verySmall" />
									</Tooltip>
								)}
							</TimeContent>
							<TablesList>
								{isOverflowTables && (
									<TableButton onClick={showAllTables}>
										+{overflowTablesCount}
									</TableButton>
								)}
								{showTables?.map(table => (
									<TableButton
										key={table}
										orderState={orderState}
									>
										{table}
									</TableButton>
								))}
							</TablesList>
						</Flex>
					</CardInfo>
				</CardContent>
			</BasicCard>
		</CardContainer>
	);
};
