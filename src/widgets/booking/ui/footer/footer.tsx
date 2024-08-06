import { ButtonContained } from "shared/ui/buttons/buttonContained";
import { ButtonOutlined } from "shared/ui/buttons/buttonOutlined";
import { Container } from "./styles";
import { selectisConflict } from "entities/hallmap";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { toBook } from "entities/orders/model/ordersThunk";
import { selectOrderBookingData } from "entities/orders";

export const Footer = () => {
    const isConflict = useAppSelector(selectisConflict);
    const bookingData = useAppSelector(selectOrderBookingData);
    const dispatch = useAppDispatch();

    const book = () => {
        dispatch(toBook(bookingData));
    }

    return (
        <Container>
            <ButtonContained disabled={isConflict} onClick={book}>Забронировать</ButtonContained>
            <ButtonOutlined color={"main"}>В лист ожидания</ButtonOutlined>
        </Container>
    );
}