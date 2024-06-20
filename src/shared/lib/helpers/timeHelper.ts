interface FormatTimeObject {
    hours: string
    minutes: string
    time: string
}

interface FormatTimeParams {
    time?: string
    day?: Date
    byUtc?: boolean
}

export const formatTime = ({time, day, byUtc = true}: FormatTimeParams): FormatTimeObject => {
    let date = new Date();
    if (time) {
        date = new Date(time);
    }
    
    if (day) {
        date = day;
    }

    let hours = date.getHours();
    let minutes = date.getMinutes();

    if (byUtc) {
        hours = date.getUTCHours();
        minutes = date.getUTCMinutes();
    }

    const timeObject: FormatTimeObject = {
        hours: "",
        minutes: "",
        time: ""
    };
    
    let formatTime = '';
    if(hours < 10) {
        formatTime = `0${hours}`;
    } else {
        formatTime = `${hours}`;
    }
    timeObject.hours = formatTime;

    if (minutes < 10) {
        formatTime += `:0${minutes}`
        timeObject.minutes =`0${minutes}`;
    } else {
        formatTime += `:${minutes}`
        timeObject.minutes =`0${minutes}`;
    }

    timeObject.time = formatTime;
    return timeObject;
}