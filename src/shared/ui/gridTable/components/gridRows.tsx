import { Typography } from "shared/ui/typography";
import { Card, Cell, RowContainer } from "../styles";
import { FC } from "react";
import { GridRowsComponentProps } from "../types";

export const GridRows: FC<GridRowsComponentProps> = ({
    rows,
    onClickOnCard,
    columnCount,
    gridSettings = {
        moreSpaceForLastColumn: true,
        columnSize: 1,
        trackSize: 3
    },
    specificColumnSizes
}) => {
    return (
        <>
            {rows.map((row, rowIndex) => (
                <>
                    <div>{row.header}</div>
                    {row.list.map((columns) => (
                        <Card
                            onClick={() => { onClickOnCard?.(rowIndex) }}
                            key={rowIndex}
                        >
                            <RowContainer
                                $columns={gridSettings.moreSpaceForLastColumn ? columnCount - 1 : columnCount}
                                $columnSize={gridSettings.columnSize}
                                $trackSize={gridSettings.trackSize}
                                $specificColumnSizes={specificColumnSizes}
                            >
                                {columns.map(((cell, cellIndex) =>
                                    <Cell key={cellIndex}>
                                        <Typography truncate={true}>{cell}</Typography>
                                    </Cell>
                                ))}
                            </RowContainer>
                        </Card>
                    ))}
                </>
            ))}
        </>
    );
}