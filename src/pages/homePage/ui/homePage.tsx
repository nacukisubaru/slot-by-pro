import { DatePickerTimeSlots } from "features/datePickers/datePickerTimeSlots/datePickerTimeSlots";
import { DashboardContainer } from "widgets/dashboardContainer";

export const HomePage = () => {
    return (
        <DashboardContainer>
            <DatePickerTimeSlots></DatePickerTimeSlots>
        </DashboardContainer>
    );
}