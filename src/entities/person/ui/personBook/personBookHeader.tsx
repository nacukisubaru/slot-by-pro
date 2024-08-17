import { usePerson } from "entities/person/lib/hooks/usePerson";
import { FC, useEffect, useState } from "react";
import { CloseIconButton } from "shared/ui/buttons/iconButtons/closeButton";
import { Flex } from "shared/ui/flex";
import { Header } from "./styles";
import { useAppSelector } from "shared/lib/store";
import { selectFilter } from "../../model/selector";
import { InputSearch } from "shared/ui/inputSearch";
import { SearchContainer } from "./styles";
import { useDebounceCallback } from "shared/lib/debounce";
import { Typography } from "shared/ui/typography";
import { Filters } from "shared/lib/pagination";

interface PersonBookHeaderProps {
    fetch: (filters: Filters) => void
}

export const PersonBookHeader: FC<PersonBookHeaderProps> = ({
    fetch
}) => {
    const { setOpenPersonBook, setSearchMode, searchMode, isOpenPersonBook } = usePerson();
    const filter = useAppSelector(selectFilter);
    const [isResetSearch, resetSearchInput] = useState(false);

    const closePersonBook = () => {
        setOpenPersonBook(false);
        setSearchMode("searchByName");
        resetSearchInput(true);
    };

    const debouncedDispatch = useDebounceCallback(
        (search: string) => {
            fetch({search, page: 1});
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