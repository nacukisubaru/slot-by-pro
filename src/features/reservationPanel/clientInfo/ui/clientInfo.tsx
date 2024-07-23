import { Input, Textarea } from "shared/ui/Inputs/Input";
import { LabelText } from "shared/ui/label";
import { Container } from "./styles";
import { SelectTag } from "shared/ui/select/selectTag";

export const ClientInfo = () => {
    return (
        <>
            <Container>
                <LabelText>Телефон</LabelText>
                <Input $isFullWidth={true} />
            </Container>
            <Container>
                <LabelText>Имя и фамилия</LabelText>
                <Input $isFullWidth={true}  />
            </Container>
            <Container>
                <LabelText>Комментарий к карточке гостя</LabelText>
                <Textarea>dsfsd</Textarea>
            </Container>
            <Container>
                <LabelText>Теги</LabelText>
                <SelectTag />
            </Container>
        </>
    );
}