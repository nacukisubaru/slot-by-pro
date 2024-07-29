import { ButtonContained } from "shared/ui/buttons/buttonContained";
import { ButtonOutlined } from "shared/ui/buttons/buttonOutlined";
import { Container } from "./styles";
import { selectisConflict } from "entities/hallmap";
import { useAppSelector } from "shared/lib/store";

export const Footer = () => {
    const isConflict = useAppSelector(selectisConflict);

    return (
        <Container>
            <ButtonContained disabled={isConflict}>Забронировать</ButtonContained>
            <ButtonOutlined color={"main"}>В лист ожидания</ButtonOutlined>
        </Container>
    );
}