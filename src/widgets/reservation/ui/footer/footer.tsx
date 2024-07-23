import { ButtonContained } from "shared/ui/buttons/buttonContained";
import { ButtonOutlined } from "shared/ui/buttons/buttonOutlined";
import { Container } from "./styles";

export const Footer = () => {
    return (
        <Container>
            <ButtonContained>Забронировать</ButtonContained>
            <ButtonOutlined color={"main"}>В лист ожидания</ButtonOutlined>
        </Container>
    );
}