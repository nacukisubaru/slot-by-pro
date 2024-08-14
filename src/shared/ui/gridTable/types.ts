import { ReactNode } from "react";
import { WithPreloaderHOC } from "../spinner";

export interface GridRowsProps extends WithPreloaderHOC {
    tableRows: GridRows[];
    onClickOnCard?: (rowIndex: number) => void;
    specificColumnSizes?: ColumnSize[];
    gridSettings?: GridSetting;
}

export interface GridRowsComponentProps extends GridRowsProps {
    columnCount: number;
}

export interface GridTableProps extends GridRowsProps {
    headers?: string[];
    onScrollEnd?: () => void;
    isLoading: boolean;
}

interface GridSetting {
    moreSpaceForLastColumn: boolean,
    columnSize: number,
    trackSize?: number
}

type TCell = string[] | ReactNode[];
type THeader =  string | ReactNode;

export interface Row {
    header?: THeader,
    cells: {
        id?: number,
        fields: TCell[]
    }[]
}

export interface GridRows {
    header?: THeader,
    rows: Row[]
}

interface ColumnSize {
    index: number,
    size: number
}

export interface RowContainerProps {
    $columns: number,
    $columnSize: number,
    $trackSize?: number,
    $specificColumnSizes?: ColumnSize[]
}

export interface TableHeaderProps {
    headers: string[],
    gridSettings?: GridSetting
}