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
import { authorize } from 'entities/user/auth';
import { getSettings, selectSettingDefaultPerson } from 'entities/settings';
import { getPerson } from 'entities/person';

export const useAppInit = () => {
	const dispatch = useAppDispatch();
	const tagsForOrder = useAppSelector(selectTagsForOrder);
	const tagsForPerson = useAppSelector(selectTagsForPerson);
	const defaultPersonId = useAppSelector(selectSettingDefaultPerson);

	const isInitApp = useRef(false);
	const { pathname } = useLocation();

	useEffect(() => {
		if (!isInitApp.current) {
			const loadApp = async () => {
				if (!localStorage.getItem('access')) {
					await dispatch(authorize({ username: 'admin', password: 'admin' }));
				}
	
				if (!tagsForPerson.length) {
					dispatch(getTagsForPerson());
				}
	
				if (!tagsForOrder.length) {
					dispatch(getTagsForOrder());
				}
	
				dispatch(
					getTimeslots({
						date_slot: formatWithLocale(new Date(), 'yyyy-MM-dd'),
					}),
				);
	
				dispatch(getHallmapResources());
				dispatch(getPlaces());
				dispatch(getSettings());
			}

			loadApp();
		}

		isInitApp.current = true;
	}, [dispatch, pathname, tagsForOrder, tagsForPerson]);

	useEffect(() => {
		if (defaultPersonId != null) {
			dispatch(
				getPerson({
					id: defaultPersonId,
					isDefaultPerson: true,
				}),
			);
		}
	}, [dispatch, defaultPersonId]);

	return isInitApp.current;
};
