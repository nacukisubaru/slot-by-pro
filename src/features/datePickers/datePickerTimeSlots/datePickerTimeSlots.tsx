import { DatePickerInput, DatePickerRange } from "shared/ui/datepicker";

export const DatePickerTimeSlots = () => {
    //логика запрос на получение слотов по дате
    return (
        <>
            <DatePickerInput></DatePickerInput>
            <DatePickerRange></DatePickerRange>
        </>
    );
}