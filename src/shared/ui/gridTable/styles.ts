import styled from "styled-components";

export const RowContainer = styled.div<{ columns: number }>`
    display: grid;
    grid-template-columns: ${({ columns }) => 
        `repeat(${columns - 1}, 1fr) 3fr`}; /* Все колонки 1fr, кроме последней 3fr */
    gap: 48px;
    padding: 16px 12px;
    min-width: 600px;
    margin-bottom: 16px;
`;

export const Container = styled.div`
`;

export const Cell = styled.div`
    width: 85%;
    @media (min-width: 1024px) {
        width: 100%;
    }

    white-space: nowrap; /* Запрещает перенос текста на новую строку */
            overflow: hidden; /* Скрывает переполненный текст */
            text-overflow: ellipsis;
`;

export const Rows = styled.div`
    overflow-x: auto;
    height: 91vh;
`;

export const Card = styled.div`
    border-radius: 24px;
    background: #FFFFFF;

    @media only screen and (min-device-width : 768px) and (max-device-width : 768px) {
        width: fit-content;
    }

    @media only screen and (min-device-width : 820px) and (max-device-width : 820px) {
        width: fit-content;
    }
    
`;