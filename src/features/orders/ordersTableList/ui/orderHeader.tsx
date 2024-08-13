import { FC, useEffect, useState } from "react";
import { extractDate } from "shared/lib/time";

export const OrderHeader: FC<{ currentDate: string }> = ({ currentDate }) => {
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');

    useEffect(() => {
        const date = extractDate(currentDate);
        setDate(date[0]);
        setTime(date[1]);
    }, [currentDate]);

    return (
        <>
            <div>{date}</div>
            <div>{time}</div>
        </>
    );
}