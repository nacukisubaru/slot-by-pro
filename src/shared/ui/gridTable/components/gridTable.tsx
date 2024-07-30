import React, { useState } from "react";
import { Typography } from "shared/ui/typography";
import { Cell, Container, RowContainer } from "../styles";
import { TableHeader } from "./tableHeader";
import { BasicCard } from "shared/ui/cards/basicCard";

interface GridTableProps {
    headers?: string[];
    rows: React.ReactNode[][];
}

export const GridTable: React.FC<GridTableProps> = ({ headers, rows }) => {
    const [columnCount] = useState(headers?.length || rows[0]?.length || 1);

    return (
        <Container>
            {headers && <TableHeader headers={headers} />}
            {rows.map((row, rowIndex) => (
                <BasicCard>
                    <RowContainer key={rowIndex} columns={columnCount}>
                        {row.map((cell, cellIndex) => (
                            <Cell key={cellIndex}>
                                <Typography>{cell}</Typography>
                            </Cell>
                        ))}
                    </RowContainer>
                </BasicCard>
            ))}
        </Container>
    );
};