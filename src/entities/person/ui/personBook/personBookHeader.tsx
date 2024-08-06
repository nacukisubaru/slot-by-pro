import { usePerson } from "entities/person/lib/hooks/usePerson";
import { FC, ReactNode } from "react";
import { CloseIconButton } from "shared/ui/buttons/iconButtons/closeButton";
import { Flex } from "shared/ui/flex";
import { Header } from "./styles";
import { resetSearch } from "entities/person/model/personSlice";
import { useAppDispatch } from "shared/lib/store";

interface PersonBookHeaderProps {
    children: ReactNode
}

export const PersonBookHeader: FC<PersonBookHeaderProps> = ({ children }) => {
    const { setOpenPersonBook, setSearchMode } = usePerson();
    const dispatch = useAppDispatch();
    
    const closePersonBook = () => {
        setOpenPersonBook(false);
        setSearchMode("searchByName");
        dispatch(resetSearch());
    };

    return (
        <Header>
            <Flex $justify="space-between">
                {children}
                <CloseIconButton onClick={closePersonBook} />
            </Flex>
        </Header>
    );
}