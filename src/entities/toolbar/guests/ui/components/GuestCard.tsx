import { BasicCard } from 'shared/ui/cards/basicCard';
import { FC, useEffect, useMemo, useState } from 'react';
import { BasicCircleButton } from 'shared/ui/buttons/iconButtons/circleButtons';
import { formatTime } from 'shared/lib/time';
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
import { TimeIcon } from 'shared/ui/icons/time';
import { GuestsIcon } from 'shared/ui/icons/guests';
import { Truncate } from 'shared/ui/truncate';
import { TableButton } from '../buttons/tableButton';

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

	const isOverflowTables = tables.length > MAX_SHOW_TABLES && !isShowAllTables;
	const overflowTablesCount = tables.length - MAX_SHOW_TABLES;

	const showTables = useMemo(() => {
		if (isShowAllTables) {
			return tables;
		}

		return tables.slice(0, MAX_SHOW_TABLES);
	}, [tables, isShowAllTables])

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
							<TimeContent>
								<Icon>
									<TimeIcon size="verySmall" />
								</Icon>
								<TimeText>
									{visitStart} - {visitEnd}
								</TimeText>
								<div>
									<GuestsIcon size="verySmall" />
								</div>
								<TimeText>{guestQuantity}</TimeText>
							</TimeContent>
						</div>
						<TablesList>
							{isOverflowTables && (
								<TableButton onClick={toggleShowAllTables}>
									+{overflowTablesCount}
								</TableButton>
							)}
							{showTables?.map(table => (
								<TableButton key={table} orderState={orderState}>
									{table}
								</TableButton>
							))}
						</TablesList>
					</CardInfo>
				</CardContent>
			</BasicCard>
		</CardContainer>
	);
};
