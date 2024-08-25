import {
	Card,
	Cell,
	GridContainer,
	NotFound,
	PreloaderContainer,
} from '../styles';
import { FC, Fragment, useState } from 'react';
import { GridRowsProps } from '../types';
import { withPreloader } from 'shared/ui/spinner';
import { GridView } from './gridView';
import { Typography } from 'shared/ui/typography';

const InView = withPreloader(GridView, PreloaderContainer);

export const GridRows: FC<GridRowsProps> = ({
	tableRows,
	onClickOnCard,
	onScrollEnd,
	columnCount,
	highlightCardAfterClick,
	isLoadingBottom,
	gridSettings = {
		moreSpaceForLastColumn: true,
		columnSize: 1,
		trackSize: 3,
	},
	specificColumnSizes,
}) => {
	const [currentRowId, setCurrentRowId] = useState<number | undefined>(
		undefined,
	);
	const handleClickByRowCard = (id: number) => () => {
		onClickOnCard?.(id);
		if (highlightCardAfterClick) {
			setCurrentRowId(id);
		}
	};

	return (
		<>
			{!tableRows.length && (
				<NotFound>
					<Typography>
						К сожалению мы не нашли информацию по заданным фильтрам
					</Typography>
				</NotFound>
			)}
			{tableRows.map((tableRow, tableRowId) => (
				<Fragment key={tableRowId}>
					{tableRow.header}
					{tableRow.rows.map((row, tableRowIndex) => (
						<Fragment key={tableRowIndex}>
							{row.header}
							{row.cells.map((cell, rowIndex) => (
								<Card
									onClick={handleClickByRowCard(cell.id)}
									key={rowIndex}
									$selected={currentRowId === cell.id}
								>
									<GridContainer
										$columns={
											gridSettings.moreSpaceForLastColumn
												? columnCount - 1
												: columnCount
										}
										$columnSize={gridSettings.columnSize}
										$trackSize={gridSettings.trackSize}
										$specificColumnSizes={
											specificColumnSizes
										}
									>
										{cell.fields.map((cell, cellIndex) => (
											<Cell key={cellIndex}>{cell}</Cell>
										))}
									</GridContainer>
								</Card>
							))}
						</Fragment>
					))}
				</Fragment>
			))}

			<InView
				isLoading={isLoadingBottom}
				onScrollEnd={onScrollEnd}
				error={undefined}
			/>
		</>
	);
};
