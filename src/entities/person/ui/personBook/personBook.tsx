import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { selectFilter, selectPersonError, selectPersonListLoader, selectPersons, selectPersonsMap } from "../../model/selector";
import { BasicCard } from "shared/ui/cards/basicCard";
import { GridTable } from "shared/ui/gridTable";
import { usePerson } from "../../lib/hooks/usePerson";
import { Content, PersonName } from "./styles";
import { getPersons } from "../../model/personThunk";
import { PersonBookHeader } from "./personBookHeader";
import { GridRows } from "shared/ui/gridTable/types";
import { Truncate } from "shared/ui/truncate";
import { Typography } from "shared/ui/typography";

export const PersonBook = () => {
    const persons = useAppSelector(selectPersons);
    const personsMap = useAppSelector(selectPersonsMap);
    const isLoading = useAppSelector(selectPersonListLoader);
    const error = useAppSelector(selectPersonError);
    const filter = useAppSelector(selectFilter);
    const dispatch = useAppDispatch();
    const { setPerson, setOpenPersonBook, isOpenPersonBook } = usePerson();

    const [rows, setRows] = useState<GridRows[]>([]);
    const [headers] = useState(["Имя и фамилия", "Номер телефона", "Комментарий"]);

    useEffect(() => {
        const personMap = persons.map(person => {
            return {
                id: person.id,
                fields: [
                    <Truncate>
                       <PersonName>
                            <Typography truncate={true}>{person.name}</Typography>
                        </PersonName>
                    </Truncate>,
                    person.phone,
                    person.notes,
                ]
            }
        });

        setRows([{rows: [{cells: personMap}]}]);
    }, [persons]);

    const selectPerson = (personId: number) => {
        const person = personsMap.get(String(personId));
        if (person) {
            setPerson({
                ...person
            });
            setOpenPersonBook(false);
        }
    }

    const getByNextPage = () => {
        if (filter.page) {
            dispatch(getPersons(filter));
        }
    }

    return (
        <BasicCard show={isOpenPersonBook} variant={"secondary"}>
            <Content>
                <PersonBookHeader />
                <GridTable
                    headers={headers}
                    tableRows={rows}
                    columnCount={3}
                    onClickOnCard={selectPerson}
                    onScrollEnd={getByNextPage}
                    isLoading={isLoading}
                    error={error}
                />
            </Content>
        </BasicCard>
    );
};