import { useEffect, useRef } from 'react';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import {
	getTagsForOrder,
	getTagsForPerson,
	selectTagsForOrder,
	selectTagsForPerson,
} from 'entities/tags';
import { getTimeslots } from 'entities/toolbar/timeslots';
import { formatWithLocale } from 'shared/lib/datepicker';
import { getPlaces } from 'entities/toolbar/places';
import { useLocation } from 'react-router-dom';
import { getHallmapResources } from 'entities/hallmap';

export const useAppInit = () => {
	const dispatch = useAppDispatch();
	const tagsForOrder = useAppSelector(selectTagsForOrder);
	const tagsForPerson = useAppSelector(selectTagsForPerson);

	const isInitApp = useRef(false);
	const { pathname } = useLocation();

	useEffect(() => {
		if (!isInitApp.current) {
			if (!tagsForPerson.length) {
				dispatch(getTagsForPerson());
			}

			if (!tagsForOrder.length) {
				dispatch(getTagsForOrder());
			}

			if (pathname !== '/') {
				dispatch(
					getTimeslots({
						date_slot: formatWithLocale(new Date(), 'yyyy-MM-dd'),
					}),
				);
			}

			dispatch(getHallmapResources());
			dispatch(getPlaces());
		}

		isInitApp.current = true;
	}, [dispatch, pathname, tagsForOrder, tagsForPerson]);
};
