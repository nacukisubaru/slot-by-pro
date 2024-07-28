import { ButtonContained } from "shared/ui/buttons/buttonContained";
import { ButtonOutlined } from "shared/ui/buttons/buttonOutlined";
import { Container } from "./styles";
import { selectisConflict } from "entities/hallmap";
import { useAppSelector } from "shared/lib/store";
import { useEffect, useState } from "react";

export const Footer = () => {
    const [canBooking, setCanBooking] = useState<boolean>(true);
    const isConflict = useAppSelector(selectisConflict);

    useEffect(() => {
        setCanBooking(!isConflict);
    }, [isConflict]);

    return (
        <Container>
            <ButtonContained disabled={canBooking}>Забронировать</ButtonContained>
            <ButtonOutlined color={"main"}>В лист ожидания</ButtonOutlined>
        </Container>
    );
}