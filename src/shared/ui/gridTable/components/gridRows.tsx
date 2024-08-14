import { Typography } from "shared/ui/typography";
import { Card, Cell, GridContainer } from "../styles";
import { FC, Fragment } from "react";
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
            {tableRows.map((tableRow) => (
                <>
                    <div>{tableRow.header}</div>
                    {tableRow.rows.map((row, tableRowIndex) => (
                        <Fragment key={tableRowIndex}>
                            <div>{row.header}</div>
                            {row.cells.map(((cell, rowIndex) =>
                                <Card
                                    onClick={() => { cell.id && onClickOnCard?.(cell.id) }}
                                    key={rowIndex}
                                >
                                    <GridContainer
                                        $columns={gridSettings.moreSpaceForLastColumn ? columnCount - 1 : columnCount}
                                        $columnSize={gridSettings.columnSize}
                                        $trackSize={gridSettings.trackSize}
                                        $specificColumnSizes={specificColumnSizes}
                                    >
                                        {cell.fields.map(((cell, cellIndex) =>
                                            <Cell key={cellIndex}>
                                                <Typography truncate={true}>{cell}</Typography>
                                            </Cell>
                                        ))}
                                    </GridContainer>
                                </Card>
                            ))}

                        </Fragment>
                    ))}
                </>
            ))}
        </>
    );
}