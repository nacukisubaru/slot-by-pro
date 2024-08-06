import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { selectFilter, selectPersonError, selectPersonListLoader, selectPersons } from "../../model/selector";
import { BasicCard } from "shared/ui/cards/basicCard";
import { GridTable } from "shared/ui/gridTable";
import { usePerson } from "../../lib/hooks/usePerson";
import { InputSearch } from "shared/ui/inputSearch";
import { Content, SearchContainer } from "./styles";
import { getPersons } from "../../model/personThunk";
import { useDebounceCallback } from "shared/lib/debounce";
import { Typography } from "shared/ui/typography";
import { PersonBookHeader } from "./personBookHeader";

type Row = React.ReactNode[];
export const PersonBook = () => {
    const persons = useAppSelector(selectPersons);
    const isLoading = useAppSelector(selectPersonListLoader);
    const error = useAppSelector(selectPersonError);
    const filter = useAppSelector(selectFilter);
    const dispatch = useAppDispatch();
    const [rows, setRows] = useState<Row[]>([]);
    const [headers] = useState(["Имя и фамилия", "Номер телефона", "Комментарий"]);
    const { setPerson, setOpenPersonBook, searchMode, isOpenPersonBook } = usePerson();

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
            setOpenPersonBook(false);
        }
    }

    const debouncedDispatch = useDebounceCallback(
        (search: string) => {
            dispatch(getPersons({ ...filter, search }));
        },
        500
    );

    const search = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const search = event.target.value;
        debouncedDispatch(search);
    };

    const getByNextPage = () => {
        if (filter.page) {
            dispatch(getPersons(filter));
        }
    }
   
    return (
        <BasicCard show={isOpenPersonBook} variant={"secondary"}>
            <Content>
                <PersonBookHeader>
                    {searchMode === "searchByName" ? (
                        <SearchContainer>
                            <InputSearch onChange={search} />
                        </SearchContainer>
                    ) : (
                        <Typography mode={"large"}>Поиск по номеру телефона: {filter.search}</Typography>
                    )}
                </PersonBookHeader>
                <GridTable
                    headers={headers}
                    rows={rows}
                    onClickOnCard={selectPerson}
                    onScrollEnd={getByNextPage}
                    isLoading={isLoading}
                    error={error}
                />
            </Content>
        </BasicCard>
    );
};