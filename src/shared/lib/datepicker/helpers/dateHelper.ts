import { format } from 'date-fns';
import { ru } from 'date-fns/locale';
import { TDay, TDaysRange } from 'shared/types';
import { DateTime } from 'luxon';

export const formatWithLocale = (day: TDay, formatString: string) => {
	if (day) {
		return format(day, formatString, { locale: ru });
	}

	return '';
};

export const formatISODate = (date: TDay) => {
	return formatWithLocale(date, "yyyy-MM-dd'T'HH:mm:ss") + 'Z';
};

export const formatDateToDayMonthAndWeek = (day: TDay) => {
	const dayMonth = formatWithLocale(day, `dd MMMM`);
	const dayOfWeek = formatWithLocale(day, `eeeeee`);
	if (dayMonth && dayOfWeek) {
		const dayStr = dayMonth + ' ' + dayOfWeek.toUpperCase();
		return dayStr;
	}

	return '';
};

export const formatDateToDaysRangeStr = (daysRange: TDaysRange) => {
	const format = `dd MMMM yyyy`;
	const from = formatWithLocale(daysRange?.from, format);
	const to = formatWithLocale(daysRange?.to, format);

	let daysRangeStr = '';
	if (from && !to) {
		daysRangeStr = from + ' -';
	} else if (from && to) {
		daysRangeStr = from + ' - ' + to;
	}

	return daysRangeStr;
};

export const JSDateFromISO = (isoString: string) => {
	const date = DateTime.fromISO(isoString, { zone: 'utc' });
	return date.toISODate();
};

export const getDateRangeFromToday = (
	offsetByTimezone: boolean = false,
	interval: number = 0,
) => {
	const today = new Date();
	let hours = 0;

	if (offsetByTimezone) {
		const timezoneOffsetInHours = -today.getTimezoneOffset() / 60;
		hours = 24 - timezoneOffsetInHours;
	}

	today.setUTCHours(hours, 0, 0, 0);

	const dayAfterTomorrow = new Date(today);
	dayAfterTomorrow.setUTCDate(dayAfterTomorrow.getUTCDate() + interval);
	dayAfterTomorrow.setUTCHours(hours, 0, 0, 0);

	return [today, dayAfterTomorrow];
};
