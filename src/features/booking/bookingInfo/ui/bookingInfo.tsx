import { Textarea } from "shared/ui/Inputs/Input";
import { LabelText } from "shared/ui/label";
import { SelectTag } from "shared/ui/select/selectTag";
import { Container } from "./styles";

export const BookingInfo = () => {
    return (
        <>
            <Container>
                <LabelText>Комментарий к бронированию</LabelText>
                <Textarea />
            </Container>

            <Container>
                <LabelText>Теги</LabelText>
                <SelectTag />
            </Container>
        </>
    );
}