import { Textarea } from "shared/ui/Inputs/Input";
import { LabelText } from "shared/ui/label";
import { Container } from "./styles";
import { TagsOptions } from "entities/tags";

export const BookingInfo = () => {

    return (
        <>
            <Container>
                <LabelText>Комментарий к бронированию</LabelText>
                <Textarea />
            </Container>

            <Container>
                <LabelText>Теги</LabelText>
                <TagsOptions isForOrder={true} />
            </Container>
        </>
    );
}