import styled from "styled-components";

export const MenuList = styled.ul`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    padding: 0;
`;

export const MenuListWrapper = styled.div`
    border: 2px solid #DDDDDD;
    border-left: none;
    width: 43px;
    padding: 7px;
    /*временно убрать когда будет карта в контейнере*/
    height: 851px;
`;

export const Item = styled.li`
    height: 32px;
    width: 33px;
`;