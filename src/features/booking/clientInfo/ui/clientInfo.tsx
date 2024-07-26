import { Input, Textarea } from "shared/ui/Inputs/Input";
import { LabelText } from "shared/ui/label";
import { Container } from "./styles";
import { SelectTag } from "shared/ui/select/selectTag";
import { useHookFormMask } from 'use-mask-input';
import { useForm } from 'react-hook-form';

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
                <Textarea>dsfsd</Textarea>
            </Container>
            <Container>
                <LabelText>Теги</LabelText>
                <SelectTag />
            </Container>
        </>
    );
}

