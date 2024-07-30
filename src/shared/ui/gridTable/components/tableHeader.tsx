import React from "react";
import { Typography } from "shared/ui/typography";
import { RowContainer } from "../styles";

export const TableHeader: React.FC<{ headers: string[] }> = ({ headers = [] }) => {
    return (
        <>
            {headers && headers.length && (
                <RowContainer columns={headers.length}>
                    {headers.map((header, index) => (
                        <div key={index}>
                            <Typography mode={"small"}>{header}</Typography>
                        </div>
                    ))}
                </RowContainer>
            )}
        </>
    );
};