import { ButtonContained } from "shared/ui/buttons/buttonContained";
import { ButtonContainer, ButtonsContainer, TopButtonsContainer } from "../styles/content";
import { Flex } from "shared/ui/flex";
import { useEffect } from "react";
import { CloseIconButton } from "shared/ui/buttons/iconButtons/closeButton";
import { PenIconButton } from "shared/ui/buttons/iconButtons/penButton";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { getOrder, toStartVisitForOrder } from "../../../model/ordersThunk";
import { withPreloader } from "shared/ui/spinner";
import { OrderInfo } from "./OrderInfo";
import { Panel } from "shared/ui/panel";
import { useOrderInfo } from "./provider/useOrderInfo";
import { useModal } from "shared/lib/modal";
import { ButtonText } from "shared/ui/buttons/buttonText";
import { resetOrderDetail, selectOrderDetail, selectOrderLoader, selectOrdersError } from "entities/orders";

export const OrderInfoPanel = () => {
    const OrderInfoWithLoader = withPreloader(OrderInfo);
    const { isOpen, selectedId, toggleOpen } = useOrderInfo();

    const orderDetail = useAppSelector(selectOrderDetail);
    const isLoading = useAppSelector(selectOrderLoader);
    const error = useAppSelector(selectOrdersError);

    const dispatch = useAppDispatch();
    const { openModal } = useModal();

    const accomodateGuests = async () => {
        if (selectedId) {
            await dispatch(toStartVisitForOrder({ id: selectedId }));
        }
    }

    useEffect(() => {
        if (isOpen && selectedId) {
            dispatch(getOrder({id: selectedId}));
        } else {
            dispatch(resetOrderDetail());
        }
    }, [isOpen, selectedId, dispatch]);

    return (
        <Panel isOpen={isOpen}>
            <TopButtonsContainer>
                <PenIconButton onClick={openModal} />
                <CloseIconButton onClick={toggleOpen} />
            </TopButtonsContainer>

            <OrderInfoWithLoader order={orderDetail} isLoading={isLoading} error={error} />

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