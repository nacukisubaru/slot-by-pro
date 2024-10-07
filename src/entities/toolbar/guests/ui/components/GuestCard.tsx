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
import { stateUIMap } from 'entities/orders';
import { OrderUIState } from 'entities/orders/model/types';

const MAX_TABLES_SHOW = 3;

export const GuestsCard: FC<GuestsCardProps> = ({
	id,
	guestName,
	guestVisit,
	guestQuantity,
	tables,
	select,
	status,
}) => {
	const [visitStart, setVisitStart] = useState('');
	const [visitEnd, setVisitEnd] = useState('');
	const [tablesVariant, setTablesVariant] = useState<OrderUIState>(OrderUIState.DEFAULT);
	const [isShowAllTables, setShowAllTables] = useState(false);

	const isOverflowTables = tables.length > MAX_TABLES_SHOW && !isShowAllTables;

	const showTables = useMemo(() => {
		if (isShowAllTables) {
			return tables;
		}

		return tables.slice(0, MAX_TABLES_SHOW);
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
		setTablesVariant(stateUIMap.get(status) || OrderUIState.DEFAULT);
	}, [guestVisit.visitStart, guestVisit.visitEnd, status]);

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
								<BasicCircleButton variant="default" onClick={toggleShowAllTables}>
									+{tables.length - MAX_TABLES_SHOW}
								</BasicCircleButton>
							)}
							{showTables?.map(table => {
								return (
									<BasicCircleButton key={table} variant={tablesVariant}>
										{table}
									</BasicCircleButton>
								);
							})}
						</TablesList>
					</CardInfo>
				</CardContent>
			</BasicCard>
		</CardContainer>
	);
};
