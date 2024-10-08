import { FC, useEffect, useMemo, useState } from 'react';
import { formatTime } from 'shared/lib/time';
import { BasicCard } from 'shared/ui/cards/basicCard';
import { GuestsIcon } from 'shared/ui/icons/guests';
import { TimeIcon } from 'shared/ui/icons/time';
import { Truncate } from 'shared/ui/truncate';
import { TableButton } from '../buttons/tableButton';
import menComing from 'assets/icons/men-coming-icon.svg';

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
import { TimerIcon } from 'shared/ui/icons/timer/menComing';
import { Tooltip } from 'shared/ui/tooltip';
import { Flex } from 'shared/ui/flex';

const MAX_SHOW_TABLES = 3;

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
	const [isShowAllTables, setShowAllTables] = useState(false);

	const isOverflowTables =
		tables.length > MAX_SHOW_TABLES && !isShowAllTables;
	const overflowTablesCount = tables.length - MAX_SHOW_TABLES;

	const showTables = useMemo(() => {
		if (isShowAllTables) {
			return tables;
		}

		return tables.slice(0, MAX_SHOW_TABLES);
	}, [tables, isShowAllTables]);

	const selectCardId = () => {
		select && select(id);
	};

	const toggleShowAllTables = () => {
		setShowAllTables(prev => !prev);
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
				<CardContent>
					<CardInfo>
						<div>
							<Title onClick={selectCardId}>
								<Truncate>{guestName}</Truncate>
							</Title>
						</div>
						<Flex $justify="space-between">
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
									<TableButton onClick={toggleShowAllTables}>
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
