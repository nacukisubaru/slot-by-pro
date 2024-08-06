import { LabelText } from "shared/ui/label";
import { Container } from "./styles";
import { TagsOptions } from "entities/tags";
import { Textarea } from "shared/ui/Inputs/textarea";
import { MultiValue } from "react-select";
import { Option } from "shared/types";
import { useAppDispatch } from "shared/lib/store";
import { updateBookingNotes, updateBookingTags } from "entities/orders";
import { Controller, ControllerRenderProps, useForm } from "react-hook-form";
import { ChangeEvent } from "react";

type FormValues = {
    notes: string;
};

export const BookingInfo = () => {

    const { control} = useForm<FormValues>({
        defaultValues: {
            notes: ''
        }
    });

    const dispatch = useAppDispatch();
    const selectTag = (values: MultiValue<Option>) => {
        const tags = values.map((val) => val.label);
        dispatch(updateBookingTags({tags}));
    }

    const changeNotes = (
        event: ChangeEvent<HTMLTextAreaElement>,
        field: ControllerRenderProps<FormValues, "notes">
    ) => {
        const notes = event.target.value;
        field.onChange(event);
        dispatch(updateBookingNotes({notes}));
    }

    return (
        <>
            <Container>
                <LabelText>Комментарий к бронированию</LabelText>
                <Controller
                    name="notes"
                    control={control}
                    render={({ field }) => (
                        <Textarea 
                            {...field}
                            value={field.value}
                            onChange={(event) => changeNotes(event, field)}
                        />
                    )}
                />
            </Container>

            <Container>
                <LabelText>Теги</LabelText>
                <TagsOptions 
                    isForOrder={true} 
                    onSelect={selectTag}
                />
            </Container>
        </>
    );
}