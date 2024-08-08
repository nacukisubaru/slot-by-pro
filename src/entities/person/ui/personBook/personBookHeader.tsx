import { usePerson } from "entities/person/lib/hooks/usePerson";
import { FC, ReactNode, useEffect, useState } from "react";
import { CloseIconButton } from "shared/ui/buttons/iconButtons/closeButton";
import { Flex } from "shared/ui/flex";
import { Header } from "./styles";
import { resetSearch } from "entities/person/model/personSlice";
import { useAppDispatch } from "shared/lib/store";

import {  useAppSelector } from "shared/lib/store";
import { selectFilter } from "../../model/selector";

import { InputSearch } from "shared/ui/inputSearch";
import { SearchContainer } from "./styles";
import { getPersons } from "../../model/personThunk";
import { useDebounceCallback } from "shared/lib/debounce";
import { Typography } from "shared/ui/typography";


interface PersonBookHeaderProps {
}

export const PersonBookHeader: FC<PersonBookHeaderProps> = () => {
    const { setOpenPersonBook, setSearchMode, searchMode, isOpenPersonBook } = usePerson();
    const filter = useAppSelector(selectFilter);
    const dispatch = useAppDispatch();
    const [isResetSearch, resetSearchInput] = useState(false);

    const closePersonBook = () => {
        setOpenPersonBook(false);
        setSearchMode("searchByName");
        dispatch(resetSearch());
        resetSearchInput(true);
    };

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

    useEffect(() => {
        if (isOpenPersonBook) {
            resetSearchInput(false);
        }
    }, [isOpenPersonBook]);

    return (
        <Header>
            <Flex $justify="space-between">
                {searchMode === "searchByName" ? (
                    <SearchContainer>
                        <InputSearch onChange={search} clear={isResetSearch} />
                    </SearchContainer>
                ) : (
                    <Typography mode={"large"}>Поиск по номеру телефона: {filter.search}</Typography>
                )}
                <CloseIconButton onClick={closePersonBook} />
            </Flex>
        </Header>
    );
}