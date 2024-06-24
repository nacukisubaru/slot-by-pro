import { useEffect, useState } from 'react';
import { formatTime } from './timeHelper';
import { FormatTimeObject } from './types';

export const useTime = () => {
    const [time, setTime] = useState(new Date());
    const [formattedTime, setFormattedTime] = useState<FormatTimeObject | undefined>();

    useEffect(() => {
        const interval = setInterval(() => {
            const day = new Date();
            setTime(day);
            setFormattedTime(formatTime({day, byUtc: false}));
        }, 1000);
       
        return () => {
            clearInterval(interval);
        };
    }, []);

    return {time, formattedTime}
}