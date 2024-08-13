import { FC, useEffect, useState } from "react";
import { extractDate } from "shared/lib/time";

export const OrderHeader: FC<{ currentDate: string }> = ({ currentDate }) => {
    const [time, setTime] = useState('');

    useEffect(() => {
        const date = extractDate(currentDate)[1];
        setTime(date[1]);
    }, [currentDate]);

    return (
        <div>{time}</div>
    );
}