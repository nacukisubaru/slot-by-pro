import { ButtonContained } from "shared/ui/buttons/buttonContained";
import { ButtonContainer, ButtonsContainer, TopButtonsContainer } from "../styles/content";
import { ButtonOutlined } from "shared/ui/buttons/buttonOutlined";
import { Flex } from "shared/ui/flex";
import { useEffect, useState } from "react";
import { CloseIconButton } from "shared/ui/buttons/iconButtons/closeButton";
import { PenIconButton } from "shared/ui/buttons/iconButtons/penButton";
import { useAppDispatch } from "shared/lib/store";
import { toStartVisitForOrder } from "../../../model/ordersThunk";
import { useGetOrderQuery } from "entities/orders/model/ordersApi";
import { withPreloader } from "shared/ui/spinner";
import { OrderInfo } from "./OrderInfo";
import { Panel } from "shared/ui/panel";
import { useOrderInfo } from "./provider/useOrderInfo";
import { useModal } from "shared/lib/modal";
import { ButtonText } from "shared/ui/buttons/buttonText";

export const OrderInfoPanel = () => {

    const { isOpen, selectedId, toggleOpen } = useOrderInfo();
    const [shouldFetch, setShouldFetch] = useState(false);
    const { data, error, isLoading } = useGetOrderQuery(selectedId, { skip: !shouldFetch, refetchOnMountOrArgChange: true, });
    const dispatch = useAppDispatch();
    const { openModal } = useModal();

    const accomodateGuests = async () => {
        if (selectedId) {
            await dispatch(toStartVisitForOrder({ id: selectedId }));
        }
    }
    
    useEffect(() => {
        if (selectedId) {
            setShouldFetch(true);
        }
    }, [selectedId])

    const OrderInfoWithLoader = withPreloader(OrderInfo);

    return (
        <Panel isOpen={isOpen}>
            <TopButtonsContainer>
                <PenIconButton onClick={openModal} />
                <CloseIconButton onClick={toggleOpen} />
            </TopButtonsContainer>

            <OrderInfoWithLoader order={data} isLoading={isLoading} error={error} />

            <ButtonsContainer>
                <ButtonContainer>
                    <ButtonContained isFullWidth={true} onClick={accomodateGuests}>
                        Гости пришли
                    </ButtonContained>
                </ButtonContainer>
                <Flex $justify="space-between">
                    <ButtonText color="danger">Отменить бронь</ButtonText>
                    <ButtonText color="main">В лист ожидания</ButtonText>
                </Flex>
            </ButtonsContainer>

        </Panel>
    );
}