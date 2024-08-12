import styled from "styled-components";
import { RowContainerProps } from "./types";

// export const RowContainer = styled.div<RowContainerProps>`
//     display: grid;
//     grid-template-columns: ${props => 
//         `repeat(${props.$columns}, ${props.$columnSize}fr) ${props.$trackSize}fr`}; /* Все колонки 1fr, кроме последней 3fr */
//     gap: 48px;
//     padding: 16px 12px;
//     min-width: 600px;
//     margin-bottom: 16px;
// `;

export const RowContainer = styled.div<RowContainerProps>`
    display: grid;
    grid-template-columns: ${props => {
        // Инициализируем массив с базовым размером для всех колонок
        const columnSizes = Array(props.$columns).fill(`${props.$columnSize}fr`);

        // Применяем конкретные размеры колонок, если они переданы
        props.$specificColumnSizes?.forEach(({ index, size }) => {
            if (index >= 1 && index <= props.$columns) {
                columnSizes[index - 1] = `${size}fr`; // Индексация с 1 (index - 1 для массива)
            }
        });

        // Добавляем размер последней колонки, если указан
        if (props.$trackSize !== undefined) {
            columnSizes.push(`${props.$trackSize}fr`);
        }

        // Возвращаем строку с размерами колонок
        return columnSizes.join(' ');
    }};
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

    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
`;

export const Rows = styled.div`
    overflow: auto;
    height: 85vh;
`;

export const Card = styled.div`
    border-radius: 24px;
    background: #FFFFFF;
    cursor: pointer;
    
    @media only screen and (min-device-width : 768px) and (max-device-width : 768px) {
        width: fit-content;
    }

    @media only screen and (min-device-width : 820px) and (max-device-width : 820px) {
        width: fit-content;
    }
    
`;