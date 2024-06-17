import { Timeslots } from "widgets/hallmapToolbar/timeslotsTool/ui/timeslots";

//здесь будут подключаться виджет гостей и таймслотов составляя один виджет тулбар карты столов
//внутрь children прокидывать карту hallmap
export const HallmapToolbar = () => {
    return (
        <Timeslots />
    );
}