import { Typography } from "shared/ui/typography";
import { Card, Cell, GridContainer } from "../styles";
import { FC } from "react";
import { GridRowsComponentProps } from "../types";

export const GridRows: FC<GridRowsComponentProps> = ({
    tableRows,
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
            {tableRows.map((tableRow, rowIndex) => (
                <>
                    <div>{tableRow.header}</div>
                    {tableRow.rows.map((row) => (
                        <>
                            <div>{row.header}</div>
                            {row.cells.map(((cell, cellIndex) =>
                                <Card
                                    onClick={() => { onClickOnCard?.(rowIndex) }}
                                    key={rowIndex}
                                >
                                    <GridContainer
                                        $columns={gridSettings.moreSpaceForLastColumn ? columnCount - 1 : columnCount}
                                        $columnSize={gridSettings.columnSize}
                                        $trackSize={gridSettings.trackSize}
                                        $specificColumnSizes={specificColumnSizes}
                                    >
                                        {cell.map(((cell, cellIndex) =>
                                            <Cell key={cellIndex}>
                                                <Typography truncate={true}>{cell}</Typography>
                                            </Cell>
                                        ))}
                                    </GridContainer>
                                </Card>
                            ))}

                        </>
                    ))}
                </>
            ))}
        </>
    );
}