
import { pluralize } from "numeralize-ru";
import { FormatTimeObject, FormatTimeParams } from "./types";

export const formatTime = ({ time, day, byUtc = true }: FormatTimeParams): FormatTimeObject | false => {
    let date = new Date();
    if (time) {
        date = new Date(time);
    }

    if (isNaN(date.getTime())) {
        return false;
    }

    if (day) {
        date = day;
    }

    let hours = date.getHours();
    let minutes = date.getMinutes();
    let seconds = date.getSeconds();

    if (byUtc) {
        hours = date.getUTCHours();
        minutes = date.getUTCMinutes();
        seconds = date.getUTCSeconds();
    }

    const timeObject: FormatTimeObject = {
        hours: "",
        minutes: "",
        time: "",
        timeWithSec: ""
    };

    let formatTime = '';
    if (hours < 10) {
        formatTime = `0${hours}`;
    } else {
        formatTime = `${hours}`;
    }
    timeObject.hours = formatTime;

    if (minutes < 10) {
        formatTime += `:0${minutes}`
        timeObject.minutes = `0${minutes}`;
    } else {
        formatTime += `:${minutes}`
        timeObject.minutes = `${minutes}`;
    }

    timeObject.time = formatTime;
    timeObject.timeWithSec = formatTime;

    if (seconds < 10) {
        timeObject.timeWithSec += `:0${seconds}`;
    } else {
        timeObject.timeWithSec += `:${seconds}`;
    }

    return timeObject;
}

export const getDiffBetweenDates = (timestampOne: Date, timestampTwo: Date) => {
    if (timestampOne && timestampTwo) {
        const timestamp1 = timestampOne.getTime();
        const timestamp2 = timestampTwo.getTime();

        const difference = timestamp2 - timestamp1;

        const minutes = Math.floor(Math.abs(difference / 60000));
        const hours = Math.floor(Math.abs(difference / 3600000));
        const days = Math.floor(Math.abs(difference / (3600000 * 24)));

        return { difference, minutes, hours, days };
    }
}

export const formatDuration = (dateString: string, durationMinutes: number) => {
    const date = new Date(dateString);
    const endDate = new Date(date.getTime() + durationMinutes * 60000);

    const hours = endDate.getUTCHours() - date.getUTCHours();
    const minutes = endDate.getUTCMinutes() - date.getUTCMinutes();

    if (hours === 0) {
        return `${minutes} ${pluralize(minutes, 'минута', 'минуты', 'минут')}`;
    }

    const hoursStr = `${hours} ${pluralize(hours, 'час', 'часа', 'часов')}`;
    const minutesStr = `${minutes} ${pluralize(minutes, 'минута', 'минуты', 'минут')}`;

    return `${hoursStr} ${minutesStr}`;
}

export const formatDateTimeToISO = (date: string, time: string): string => {
    const [day, month, year] = date.split('.').map(Number);
    const [hours, minutes] = time.split(':').map(Number);
    const dateTime = new Date(Date.UTC(year, month - 1, day, hours, minutes));
    return dateTime.toISOString();
};

export const replaceTimeInISODate = (isoDate: string, newTime: string): string => {
    const [newHours, newMinutes] = newTime.split(':').map(Number);

    if (isNaN(newHours) || newHours < 0 || newHours > 23 ||
        isNaN(newMinutes) || newMinutes < 0 || newMinutes > 59) {
        throw new Error('Invalid time format');
    }

    const date = new Date(isoDate);
    date.setUTCHours(newHours, newMinutes, 0, 0);

    return date.toISOString();
};

export const timeToMinutes = (time: string): number => {
    const timeParts = time.split(':');
    if (timeParts.length !== 2) {
        throw new Error('Invalid time format. Expected "HH:MM"');
    }

    const [hours, minutes] = timeParts.map(part => parseInt(part, 10));

    if (isNaN(hours) || isNaN(minutes) || hours < 0 || minutes < 0 || minutes >= 60) {
        throw new Error('Invalid time value. Hours must be >= 0 and minutes must be >= 0 and < 60');
    }

    return hours * 60 + minutes;
};