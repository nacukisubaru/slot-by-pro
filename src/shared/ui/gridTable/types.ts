import { ReactNode } from 'react';
import { WithPreloaderHOC } from '../spinner';

export interface GridRowsProps extends WithPreloaderHOC {
	tableRows: GridRows[];
	onClickOnCard?: (rowIndex: number) => void;
	onScrollEnd?: () => void;
	specificColumnSizes?: ColumnSize[];
	gridSettings?: GridSetting;
	gridStyles?: GridStyles;
	columnCount: number;
	selectedRowId?: number;
	isLoadingBottom: boolean;
	notFoundText?: string;
}

export interface GridTableProps extends Omit<GridRowsProps, 'isLoading'> {
	headers?: string[];
	isFixedHeader?: boolean;
	isLoading?: boolean;
}

interface GridStyles {
	rowsHeight?: string;
	rowsPadding?: string;
	rowHeight?: string;
	rowCardColor?: string;
	rowPadding?: string;
	rowMargin?: string;
	rowCorners?: string;
}

interface GridSetting {
	moreSpaceForLastColumn?: boolean;
	columnSize: number;
	trackSize?: number;
}

type Field = string | ReactNode | JSX.Element;

export interface Row {
	header?: Field;
	cells: {
		id: number;
		fields: Field[];
	}[];
}

export interface GridRows {
	header?: Field;
	rows: Row[];
}

interface ColumnSize {
	index: number;
	size: number;
}

export interface RowContainerProps {
	$columns: number;
	$columnSize: number;
	$trackSize?: number;
	$specificColumnSizes?: ColumnSize[];
	$padding?: string;
	$height?: string;
	isFixedHeader?: boolean;
}

export interface TableHeaderProps {
	headers: string[];
	isFixedHeader?: boolean;
	gridSettings?: GridSetting;
	specificColumnSizes?: ColumnSize[];
}

export interface CardProps {
	$selected: boolean;
	$bgColor?: string;
	$margin?: string;
	$borderRadius?: string;
	bordered?: boolean;
}
