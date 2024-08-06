import { Typography } from "shared/ui/typography";
import { Card, Cell, RowContainer } from "../styles";
import { FC } from "react";
import { GridRowsComponentProps } from "../types";

export const GridRows: FC<GridRowsComponentProps> = ({
    rows,
    onClickOnCard,
    columnCount
}) => {
    return (
        <>
            {rows.map((row, rowIndex) => (
                <Card
                    onClick={() => { onClickOnCard && onClickOnCard(rowIndex) }}
                    key={rowIndex}
                >
                    <RowContainer columns={columnCount}>
                        {row.map((cell, cellIndex) => (
                            <Cell key={cellIndex}>
                                <Typography truncate={true}>{cell}</Typography>
                            </Cell>
                        ))}
                    </RowContainer>
                </Card>
            ))}
        </>
    );
}