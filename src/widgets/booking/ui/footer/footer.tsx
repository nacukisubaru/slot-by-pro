import { ButtonContained } from "shared/ui/buttons/buttonContained";
import { ButtonOutlined } from "shared/ui/buttons/buttonOutlined";
import { Container } from "./styles";
import { selectHallmapSelectedTables, selectisConflict } from "entities/hallmap";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { editBooking, selectOrderBookingData, selectOrderDetail, toBook, updateBookingId } from "entities/orders";
import { useEffect, useState } from "react";
import { useBookingSlots } from "features/booking/slots/lib/hooks/useBookingSlots";
import { useClientForm } from "features/booking/clientInfo";

export const Footer = () => {
    const isConflict = useAppSelector(selectisConflict);
    const bookingData = useAppSelector(selectOrderBookingData);
    const {currentActive} = useBookingSlots();
    const dispatch = useAppDispatch();
    const [isDisabled, setDisable] = useState(false);
    const { formMethods } = useClientForm();
    const [isNewBooking, setIsNewBooking] = useState(true);
    const order = useAppSelector(selectOrderDetail);
    const selectedResources = useAppSelector(selectHallmapSelectedTables);

    const book = async () => {
        const isValid = await formMethods.trigger(['phone', 'name']);
        if (isValid) {
            if (isNewBooking) {
                dispatch(toBook(bookingData));
            } else {
                dispatch(editBooking(bookingData));
            }
        }
    }

    useEffect(() => {
        if (isConflict || !currentActive || !selectedResources.length) {
            setDisable(true);
        } else {
            setDisable(false);
        }
    }, [isConflict, currentActive, selectedResources]);

    useEffect(() => {
        if (order) {
            setIsNewBooking(false);
            dispatch(updateBookingId({id: order.id}));
        }
    }, [order]);

    return (
        <Container>
            <ButtonContained disabled={isDisabled} onClick={book}>Забронировать</ButtonContained>
            <ButtonOutlined color={"main"}>В лист ожидания</ButtonOutlined>
        </Container>
    );
}