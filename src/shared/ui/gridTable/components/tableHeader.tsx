import React from "react";
import { Typography } from "shared/ui/typography";
import { GridContainer } from "../styles";
import { TableHeaderProps } from "../types";

export const TableHeader: React.FC<TableHeaderProps> = ({ 
    headers = [],
    gridSettings = {
        moreSpaceForLastColumn: true, 
        columnSize: 1, 
        trackSize: 3
    },
}) => {
    return (
        <>
            {headers && headers.length && (
                <GridContainer
                    $columns={gridSettings.moreSpaceForLastColumn ? headers.length - 1 : headers.length}
                    $columnSize={gridSettings.columnSize}
                    $trackSize={gridSettings.trackSize}
                >
                    {headers.map((header, index) => (
                        <div key={index}>
                            <Typography mode={"small"}>{header}</Typography>
                        </div>
                    ))}
                </GridContainer>
            )}
        </>
    );
};