import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { selectFilter, selectPersonError, selectPersonListLoader, selectPersons } from "../../model/selector";
import { BasicCard } from "shared/ui/cards/basicCard";
import { GridTable } from "shared/ui/gridTable";
import { usePerson } from "../../lib/hooks/usePerson";
import { Content } from "./styles";
import { getPersons } from "../../model/personThunk";
import { PersonBookHeader } from "./personBookHeader";
import { Row } from "shared/ui/gridTable";
import { GridRows } from "shared/ui/gridTable/types";

export const PersonBook = () => {
    const persons = useAppSelector(selectPersons);
    const isLoading = useAppSelector(selectPersonListLoader);
    const error = useAppSelector(selectPersonError);
    const filter = useAppSelector(selectFilter);
    const dispatch = useAppDispatch();
    const [rows, setRows] = useState<GridRows[]>([]);
    const [headers] = useState(["Имя и фамилия", "Номер телефона", "Комментарий"]);
    const { setPerson, setOpenPersonBook, isOpenPersonBook } = usePerson();

    useEffect(() => {
        const personMap: Row[] = persons.map(person => {
            return {
                cells: [
                    person.name,
                    person.phone,
                    person.notes,
                ]
            };
        });

        setRows([{rows: personMap}]);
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
                    onClickOnCard={selectPerson}
                    onScrollEnd={getByNextPage}
                    isLoading={isLoading}
                    error={error}
                />
            </Content>
        </BasicCard>
    );
};