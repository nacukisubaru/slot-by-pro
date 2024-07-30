import React, { useEffect, useState } from "react";
import { useAppSelector } from "shared/lib/store";
import { selectPersons } from "../model/selector";
import { BasicCard } from "shared/ui/cards/basicCard";
import { GridTable } from "shared/ui/gridTable";

type Row = React.ReactNode[];

export const PersonList = () => {
    const persons = useAppSelector(selectPersons);
    const [rows, setRows] = useState<Row[]>([]);
    const [headers] = useState(["Имя и фамилия", "Номер телефона", "Комментарий"]);

    useEffect(() => {
        setRows(persons.map(person => [
            person.name,
            person.phone,
            person.notes,
        ]));
    }, [persons]);

    return (
        <BasicCard variant={"secondary"}>
            <GridTable headers={headers} rows={rows} />
        </BasicCard>
    );
};