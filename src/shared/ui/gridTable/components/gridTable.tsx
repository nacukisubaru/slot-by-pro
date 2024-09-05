import { FC } from 'react';
import { Container, Rows } from '../styles';
import { TableHeader } from './tableHeader';
import { GridTableProps } from '../types';
import { GridRows } from './gridRows';
import { withPreloader } from 'shared/ui/spinner';

const GridRowsWithLoader = withPreloader(GridRows);
export const GridTable: FC<GridTableProps> = ({
	headers,
	tableRows,
	isLoading = false,
	error = null,
	gridSettings = {
		moreSpaceForLastColumn: true,
		columnSize: 1,
		trackSize: 3,
	},
	gridStyles = {
		rowsHeight: '',
		rowCardColor: '',
		rowPadding: '',
	},
	specificColumnSizes,
	selectedRowId = undefined,
	isLoadingBottom = false,
	onClickOnCard,
	onScrollEnd,
	columnCount,
}) => {
	return (
		<Container>
			<Rows $rowsHeight={gridStyles.rowsHeight}>
				{headers && <TableHeader headers={headers} />}
				<GridRowsWithLoader
					isLoading={isLoading}
					isLoadingBottom={isLoadingBottom}
					tableRows={tableRows}
					columnCount={columnCount}
					gridSettings={gridSettings}
					gridStyles={gridStyles}
					specificColumnSizes={specificColumnSizes}
					selectedRowId={selectedRowId}
					onClickOnCard={onClickOnCard}
					onScrollEnd={onScrollEnd}
					error={error}
				/>
			</Rows>
		</Container>
	);
};
