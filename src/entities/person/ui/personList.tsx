import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { selectFilter, selectPersons } from "../model/selector";
import { BasicCard } from "shared/ui/cards/basicCard";
import { GridTable } from "shared/ui/gridTable";
import { usePerson } from "../lib/hooks/usePerson";
import { InputSearch } from "shared/ui/inputSearch";
import { Content, SearchContainer } from "./styles";
import { getPersons } from "../model/personThunk";

type Row = React.ReactNode[];

export const PersonList = () => {
    const persons = useAppSelector(selectPersons);
    const filter = useAppSelector(selectFilter);
    const dispatch = useAppDispatch();
    const [rows, setRows] = useState<Row[]>([]);
    const [headers] = useState(["Имя и фамилия", "Номер телефона", "Комментарий"]);
    const { setPerson } = usePerson();

    useEffect(() => {
        setRows(persons.map(person => [
            person.name,
            person.phone,
            person.notes,
        ]));
    }, [persons]);

    const selectPerson = (person: unknown[]) => {
        if (person) {
            setPerson({
                name: person[0] as string,
                phone: person[1] as string,
                notes: person[2] as string
            });
        }
    }

    const search = (event: React.ChangeEvent<HTMLInputElement>) => {
        const search = event.target.value;
        dispatch(getPersons({...filter, search }));
    };

    const getByNextPage = () => {
        if (filter.page) {
            dispatch(getPersons(filter));
        }
    }

    return (
        <BasicCard variant={"secondary"}>
            <Content>
                <SearchContainer>
                    <InputSearch onChange={search} />
                </SearchContainer>
                <GridTable 
                    headers={headers} 
                    rows={rows} 
                    onClickOnCard={selectPerson}
                    onScrollEnd={getByNextPage}
                />
            </Content>
        </BasicCard>
    );
};