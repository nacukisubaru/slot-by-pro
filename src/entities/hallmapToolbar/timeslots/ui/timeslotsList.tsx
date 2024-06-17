import { useEffect } from "react";
import { mappingTimeslots } from "../lib/mappers/mappingTimeslots";
import { mockData } from "../model/mock";

//здесь будет каркас таймслотов
export const TimeslotsList = () => {
    useEffect(() => {
        const timeslots = mappingTimeslots(mockData);
        timeslots.forEach((slots: Timeslot[], key) => {
            console.log({key});
            slots.map((slot) => {
                console.log({slot});
            })
        })
        //console.log({timeslots});
    }, []);
    
    return (<></>);
}