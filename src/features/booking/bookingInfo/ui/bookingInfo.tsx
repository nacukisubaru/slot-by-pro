import { Textarea } from "shared/ui/Inputs/Input";
import { LabelText } from "shared/ui/label";
import { SelectTag } from "shared/ui/select/selectTag";
import { Container } from "./styles";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { useEffect, useState } from "react";
import { getTagsList, selectTags } from "entities/tags";
import { Option } from "shared/types";

export const BookingInfo = () => {
    const dispatch = useAppDispatch();
    const [options, setOptions] = useState<Option[]>([]);
    const tags = useAppSelector(selectTags);

    useEffect(() => {
        dispatch(getTagsList({is_for_orders: true}));
    }, [dispatch]);

    useEffect(() => {
        setOptions(tags.map(tag => {
            return {value: tag.color, label: tag.name};
        }));
    }, [tags]);

    return (
        <>
            <Container>
                <LabelText>Комментарий к бронированию</LabelText>
                <Textarea />
            </Container>

            <Container>
                <LabelText>Теги</LabelText>
                <SelectTag options={options} />
            </Container>
        </>
    );
}