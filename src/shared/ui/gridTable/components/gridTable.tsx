import React, { useState } from "react";
import { Typography } from "shared/ui/typography";
import { Cell, Container, RowContainer, Rows } from "../styles";
import { TableHeader } from "./tableHeader";
import { BasicCard } from "shared/ui/cards/basicCard";
import { InView } from 'react-intersection-observer';

interface GridTableProps {
    headers?: string[];
    rows: React.ReactNode[][];
    onClickOnCard?: (rowIndex: number) => void;
    onScrollEnd?: () => void;
}

export const GridTable: React.FC<GridTableProps> = ({ headers, rows, onClickOnCard, onScrollEnd }) => {
    const [columnCount] = useState(headers?.length || rows[0]?.length || 1);

    return (
        <Container>
            {headers && <TableHeader headers={headers} />}
            <Rows>
                {rows.map((row, rowIndex) => (
                    <BasicCard onClick={() => { onClickOnCard && onClickOnCard(rowIndex) }} key={rowIndex}>
                        <RowContainer columns={columnCount}>
                            {row.map((cell, cellIndex) => (
                                <Cell key={cellIndex}>
                                    <Typography>{cell}</Typography>
                                </Cell>
                            ))}
                        </RowContainer>
                    </BasicCard>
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
            </Rows>
        </Container>
    );
};
