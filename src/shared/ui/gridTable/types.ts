import { ReactNode } from "react";
import { WithPreloaderHOC } from "../spinner";

export interface GridRowsProps extends WithPreloaderHOC {
    rows: Row[];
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

type TColumn = string[] | ReactNode[];

export interface Row {
    header?: string | ReactNode;
    list: TColumn[];
}

interface ColumnSize {
    index: number, // индекс колонки, начиная с 1
    size: number  // размер колонки в fr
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