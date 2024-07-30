import { Input, Textarea } from "shared/ui/Inputs/Input";
import { LabelText } from "shared/ui/label";
import { Container } from "./styles";
import { useHookFormMask } from 'use-mask-input';
import { useForm } from 'react-hook-form';
import { TagsOptions } from "entities/tags";

export const ClientInfo = () => {
    const { register } = useForm();
    const registerWithMask = useHookFormMask(register);
    return (
        <>
            <Container>
                <LabelText>Телефон</LabelText>
                <Input   {...registerWithMask("phone", ['+7 (999) 999-99-99'], {
                    required: true
                })} />
            </Container>
            <Container>
                <LabelText>Имя и фамилия</LabelText>
                <Input />
            </Container>
            <Container>
                <LabelText>Комментарий к карточке гостя</LabelText>
                <Textarea defaultValue={'dsfsd'} />
            </Container>
            <Container>
                <LabelText>Теги</LabelText>
                <TagsOptions isForOrder={false} />
            </Container>
        </>
    );
}

