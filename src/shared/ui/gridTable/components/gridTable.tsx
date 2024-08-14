import { FC, useState } from "react";
import { Container, Rows } from "../styles";
import { TableHeader } from "./tableHeader";
import { InView } from 'react-intersection-observer';
import { GridTableProps } from "../types";
import { GridRows } from "./gridRows";
import { withPreloader } from "shared/ui/spinner";

const GridRowsWithLoader = withPreloader(GridRows);
export const GridTable: FC<GridTableProps> = ({ 
    headers, 
    tableRows,
    isLoading = false,
    error = null,
    gridSettings = {
        moreSpaceForLastColumn: true, 
        columnSize: 1, 
        trackSize: 3
    },
    specificColumnSizes,
    onClickOnCard,
    onScrollEnd 
}) => {

    const [columnCount] = useState(headers?.length || tableRows[0]?.rows[0]?.cells[0].fields?.length || 1);

    return (
        <Container>
            <Rows>
                {headers && <TableHeader headers={headers} />}
                <GridRowsWithLoader
                    isLoading={isLoading}
                    tableRows={tableRows}
                    columnCount={columnCount}
                    gridSettings={gridSettings}
                    specificColumnSizes={specificColumnSizes}
                    onClickOnCard={onClickOnCard} 
                    error={error}
                />

                {tableRows.length > 0 && (
                    <InView
                        as="div"
                        style={{ padding: '2px', marginTop: '-19px' }}
                        onChange={(inView, _) => {
                            if (inView && onScrollEnd) {
                                onScrollEnd();
                            }
                        }}
                    />
                )}
            </Rows>
        </Container>
    );
};
