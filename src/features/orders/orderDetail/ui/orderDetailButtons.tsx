import { ButtonContained } from 'shared/ui/buttons/buttonContained';
import { Flex } from 'shared/ui/flex';
import { FC, useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { ButtonText } from 'shared/ui/buttons/buttonText';
import {
    getOrdersByDateTime,
    getWaitingOrders,
    toCancelBooking,
    toEndVisitOrder,
    toStartVisitForOrder,
    toWaitingList,
    useOrderInfo,
} from 'entities/orders';
import {
    ButtonContainer,
    ButtonsContainer,
} from './styles';
import { selectSelectedTimeslot } from 'entities/toolbar/timeslots';
import { getDateRangeFromToday } from 'shared/lib/datepicker';
import { OrderDetailButtonsProps } from './types';
import { useModal } from 'shared/lib/modal';

export const OrderDetailButtons: FC<OrderDetailButtonsProps> = ({
    order,
    goToBookingBtn = false,
    fetchData
}) => {
    const [nameButton, setNameButton] = useState("");
    const dispatch = useAppDispatch();
    const { selectedId, close } = useOrderInfo();
    const selectedTimeslot = useAppSelector(selectSelectedTimeslot);
    const {openModal} = useModal();

    useEffect(() => {
        if (order?.status === "visit_started") {
            setNameButton("Гости ушли");
        } else {
            setNameButton("Гости пришли");
        }

        if (goToBookingBtn) {
            setNameButton("Перейти в бронирование");
        }

    }, [order, goToBookingBtn]);

    const accomodateGuest = async () => {
        if (selectedId) {
            await dispatch(toStartVisitForOrder({ id: selectedId }));
        }
    };

    const seeOffGuest = async () => {
        if (selectedId) {
            await dispatch(toEndVisitOrder({ id: selectedId }));
        }
    };

    const closeAndGetList = () => {
        close();
        if (selectedTimeslot.dt_start) {
            dispatch(getOrdersByDateTime({
                dt_start: selectedTimeslot.dt_start,
                status: 'appointed'
            }));
        }
    }

    const getDateParams = () => {
        const [todayStart, todayEnd] = getDateRangeFromToday(true);
        return {
            dt_start__gte: todayStart.toISOString(),
            dt_end__lte: todayEnd.toISOString(),
            page: 1
        };
    }

    const dispatchToWaitingList = () => {
        dispatch(toWaitingList({ id: selectedId }));
        closeAndGetList();
        dispatch(getWaitingOrders(getDateParams()));
    };

    const toBooking = () => {
        openModal();
    }

    const cancelBook = () => {
        console.log({selectedId})
        dispatch(toCancelBooking({id: selectedId}));
        closeAndGetList();
        if (fetchData) {
            fetchData();
        }
    }

    const handleActionButton = () => {
        if (goToBookingBtn) {
            toBooking();
            return;
        }

        if (order?.status === "visit_started") {
            seeOffGuest();
        } else {
            accomodateGuest();
        }
    }

    return (
        <ButtonsContainer>
            <ButtonContainer>
                <ButtonContained
                    isFullWidth={true}
                    onClick={handleActionButton}
                >
                    {nameButton}
                </ButtonContained>
            </ButtonContainer>
            <Flex $justify="space-between">
                <ButtonText
                    color="danger"
                    isFullWidth={true}
                    onClick={cancelBook}
                >
                    Отменить бронь
                </ButtonText>
                {order?.status && order?.status !== 'waiting_list' && (
                    <ButtonText color="main" isFullWidth={true} onClick={dispatchToWaitingList}>
                        В лист ожидания
                    </ButtonText>
                )}
            </Flex>
        </ButtonsContainer>
    );
}