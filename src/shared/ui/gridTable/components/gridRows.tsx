import { Card, Cell, GridContainer } from "../styles";
import { FC, Fragment } from "react";
import { GridRowsProps } from "../types";
import { InView } from "react-intersection-observer";

export const GridRows: FC<GridRowsProps> = ({
    tableRows,
    onClickOnCard,
    onScrollEnd,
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
                    {tableRow.header}
                    {tableRow.rows.map((row, tableRowIndex) => (
                        <Fragment key={tableRowIndex}>
                            {row.header}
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
                                                {cell}
                                            </Cell>
                                        ))}
                                    </GridContainer>
                                </Card>
                            ))}

                        </Fragment>
                    ))}
                </>
            ))}

            <InView
                as="div"
                style={{ padding: '2px', marginTop: '-19px' }}
                onChange={(inView, _) => {
                    if (inView && onScrollEnd) {
                        onScrollEnd();
                    }
                }}
            />
        </>
    );
}