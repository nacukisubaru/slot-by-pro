import { ButtonContained } from "shared/ui/buttons/buttonContained";
import { ButtonsContainer, TopButtonsContainer } from "../styles/content";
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
import { PreloaderContainer } from "../styles/preloader";
import { useModal } from "shared/ui/modal";
import { Panel } from "shared/ui/panel";
import { useOrderInfo } from "./provider/useOrderInfo";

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

    const OrderInfoWithLoader = withPreloader(OrderInfo, PreloaderContainer);

    return (
        <Panel isOpen={isOpen}>
            <TopButtonsContainer>
                <PenIconButton onClick={openModal} />
                <CloseIconButton onClick={toggleOpen} />
            </TopButtonsContainer>

            <OrderInfoWithLoader order={data} isLoading={isLoading} error={error} />

            <ButtonsContainer>
                <ButtonContained isFullWidth={true} onClick={accomodateGuests}>
                    Гости пришли
                </ButtonContained>
                <Flex $justify="space-between">
                    <ButtonOutlined color="danger">Отменить бронь</ButtonOutlined>
                    <ButtonOutlined color="main">В лист ожидания</ButtonOutlined>
                </Flex>
            </ButtonsContainer>

        </Panel>
    );
}