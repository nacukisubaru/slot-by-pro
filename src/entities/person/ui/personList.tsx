import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { selectFilter, selectPersons } from "../model/selector";
import { BasicCard } from "shared/ui/cards/basicCard";
import { GridTable } from "shared/ui/gridTable";
import { usePerson } from "../lib/hooks/usePerson";
import { InputSearch } from "shared/ui/inputSearch";
import { Content, Header, SearchContainer } from "./styles";
import { getPersons } from "../model/personThunk";
import { Flex } from "shared/ui/flex";
import { CloseIconButton } from "shared/ui/buttons/iconButtons/closeButton";
import { useCard } from "shared/lib/basicCard";
import { useDebounceCallback } from "shared/lib/debounce";

type Row = React.ReactNode[];

export const PersonList = () => {
    const persons = useAppSelector(selectPersons);
    const filter = useAppSelector(selectFilter);
    const dispatch = useAppDispatch();
    const [rows, setRows] = useState<Row[]>([]);
    const [headers] = useState(["Имя и фамилия", "Номер телефона", "Комментарий"]);
    const { setPerson } = usePerson();
    const { hideCard } = useCard();
    const [searchTerm, setSearchTerm] = useState<string>('');

    useEffect(() => {
        setRows(persons.map(person => [
            person.name,
            person.phone,
            person.notes,
        ]));
    }, [persons]);

    const selectPerson = (personIndex: number) => {
        const person = persons[personIndex];
        if (person) {
            setPerson({
                ...person
            });
        }
    }

    const debouncedDispatch = useDebounceCallback(
        () => {
            dispatch(getPersons({ ...filter, search: searchTerm }));
        },
        500
    );

    const search = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const search = event.target.value;
        await setSearchTerm(search);
        debouncedDispatch();
    };

    const getByNextPage = () => {
        if (filter.page) {
            dispatch(getPersons(filter));
        }
    }

    return (
        <BasicCard variant={"secondary"}>
            <Content>
                <Header>
                    <Flex $justify="space-between">
                        <SearchContainer>
                            <InputSearch onChange={search} />
                        </SearchContainer>
                        <CloseIconButton onClick={hideCard} />
                    </Flex>
                </Header>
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