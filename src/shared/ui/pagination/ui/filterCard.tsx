import { useModal } from "shared/lib/modal";
import { usePaginationFilter } from "shared/lib/pagination";
import { ModalCard } from "shared/ui/cards/modalCard";
import { ButtonContained } from "shared/ui/buttons/buttonContained";
import { Flex } from "shared/ui/flex";
import { ButtonOutlined } from "shared/ui/buttons/buttonOutlined";
import { FC, ReactNode } from "react";
import { ButtonsContainer } from "./styles";

interface OrderFilterCardProps {
    reset: () => void;
    children: ReactNode;
}

export const FilterCard: FC<OrderFilterCardProps> = ({children, reset}) => {
    const { fetchDataWithDispatch } = usePaginationFilter();
    const { closeModal } = useModal();

    const getByFilter = () => {
        fetchDataWithDispatch();
        closeModal();
    };

    return (
        <ModalCard headerContent={'Фильтры'}>
            {children}
            <ButtonsContainer>
                <Flex $justify="center" $direction="column" $gap="10px">
                    <ButtonContained onClick={getByFilter}>
                        Применить
                    </ButtonContained>
                    <ButtonOutlined onClick={reset}>
                        Сбросить
                    </ButtonOutlined>
                </Flex>
            </ButtonsContainer>
        </ModalCard>
    );
}