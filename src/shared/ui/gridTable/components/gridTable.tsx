import React, { useState } from "react";
import { Typography } from "shared/ui/typography";
import { Card, Cell, Container, RowContainer, Rows } from "../styles";
import { TableHeader } from "./tableHeader";
import { BasicCard } from "shared/ui/cards/basicCard";
import { InView } from 'react-intersection-observer';
import { Truncate } from "shared/ui/truncate";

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
            <Rows>
                {headers && <TableHeader headers={headers} />}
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
