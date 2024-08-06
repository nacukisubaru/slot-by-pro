import { WithPreloaderHOC } from "../spinner";

export interface GridRowsProps extends WithPreloaderHOC {
    rows: React.ReactNode[][];
    onClickOnCard?: (rowIndex: number) => void;
}

export interface GridRowsComponentProps extends GridRowsProps {
    columnCount: number;
}

export interface GridTableProps extends GridRowsProps {
    headers?: string[];
    onScrollEnd?: () => void;
    isLoading: boolean;
}