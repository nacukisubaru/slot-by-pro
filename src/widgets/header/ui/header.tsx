import {Search} from "features/searchTables";
import { ButtonContained } from "shared/ui/buttons/buttonContained";
import { Logo } from "shared/ui/logo";
import { Wrapper } from "./styles";
import styled from "styled-components";

export const Header = () => {
    const ItemSearch = styled.div`
        margin-right: auto;
    `;

    return (
        <Wrapper>
            <Logo></Logo>
            <ItemSearch>
                <Search />
            </ItemSearch>
            <ButtonContained>Забронировать</ButtonContained>
        </Wrapper>
    );
}