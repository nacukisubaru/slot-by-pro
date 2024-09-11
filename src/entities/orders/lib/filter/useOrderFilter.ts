import { useEffect, useRef, useState } from 'react';
import {
	getResources,
	selectResourcesNames,
	selectResourcesOptions,
} from 'entities/hallmap';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { Option } from 'shared/types';

import { usePaginationFilter } from 'shared/lib/pagination';

import { MultiValue } from 'react-select';
import {
	selectOrderSlugTagsMap,
	selectOrderTagsOptions,
	selectOrderTagsSlugNamesMap,
	selectTagsForOrderMap,
} from 'entities/tags';
import { TCheckbox } from 'shared/ui/checkbox';
import { getPlaces } from 'entities/toolbar/places';
import { selectPlaces } from 'entities/toolbar/places';
import { Filter, statusesMap } from 'entities/orders';
import { useModal } from 'shared/lib/modal';
import { PaginationHook } from 'shared/lib/pagination';

interface UseOrderFilterParams {
	useResources?: boolean;
	usePlaces?: boolean;
}

export const useOrderFilter = ({
	useResources = true,
	usePlaces = true,
}: UseOrderFilterParams) => {
	const dispatch = useAppDispatch();
	const resourcesOptions: Option[] = useAppSelector(selectResourcesOptions);
	const tagsOptions = useAppSelector(selectOrderTagsOptions);
	const tagsForOrderMap = useAppSelector(selectTagsForOrderMap);
	const places = useAppSelector(selectPlaces);
	const tagsSlugMap = useAppSelector(selectOrderTagsSlugNamesMap);
	const tagsNamesBySlug = useAppSelector(selectOrderSlugTagsMap);

	const initComponentRef = useRef(false);
	const { updateFilters, fetchDataWithDispatch, resetFilters } =
		usePaginationFilter() as PaginationHook;
	const { closeModal } = useModal();

	const filters = usePaginationFilter()?.filters as unknown as Filter;
	const resourcesNames = useAppSelector(selectResourcesNames);
	const [selectedResourcesOptions, setResourcesOptions] = useState<
		Option[] | []
	>([]);

	const [selectedTagsOptions, setTagsOptions] = useState<Option[] | []>([]);

	const [selectedStatusCheckbox, setSelectedStatusCheckbox] = useState<
		TCheckbox[] | []
	>([]);

	const [selectedPlacesCheckbox, setSelectedPlacesCheckbox] = useState<
		TCheckbox[] | []
	>([]);

	const [selectedConfirmedCheckbox, setSelectedConfirmedCheckbox] =
		useState<TCheckbox | null>(null);

	const changeResources = (resources: MultiValue<Option>) => {
		const resourcesIds = resources.map(resource => resource.value);
		if (!resourcesIds.length) {
			delete filters.appointment__resources;
			resetFilters({ newFilters: filters, withRequest: false });
		} else {
			updateFilters({ appointment__resources: resourcesIds });
		}
	};

	const changeTags = (tagsOptions: MultiValue<Option>) => {
		const tags = tagsOptions.map(tag => tagsSlugMap.get(tag.label));

		if (!tags.length) {
			delete filters.tags;
			resetFilters({ newFilters: filters, withRequest: false });
		} else {
			updateFilters({ tags });
		}
	};

	const changeParticipantsStart = (participants_count__gte: string) => {
		const filter: Filter = { participants_count__gte };
		const participantslte = Number(filters?.participants_count__lte);
		if (!participants_count__gte) {
			delete filters.participants_count__gte;
			updateFilters(filters);
		} else {
			if (
				participantslte &&
				Number(participants_count__gte) > participantslte
			) {
				filter.participants_count__gte = participantslte.toString();
			}
			updateFilters(filter);
		}
	};

	const changeParticipantsEnd = (participants_count__lte: string) => {
		const filter: Filter = { participants_count__lte };
		const participantsgte = Number(filters?.participants_count__gte);
		if (!participants_count__lte) {
			delete filters.participants_count__lte;
			updateFilters(filters);
		} else {
			if (
				participantsgte &&
				Number(participants_count__lte) < participantsgte
			) {
				filter.participants_count__lte = participantsgte.toString();
			}
			updateFilters(filter);
		}
	};

	const changeStatusCheckbox = (checkboxes: TCheckbox[] | []) => {
		if (!checkboxes.length) {
			delete filters.status;
			resetFilters({ newFilters: filters, withRequest: false });
		} else {
			const status = checkboxes.map(checkbox => checkbox.id);
			const filter: Filter = { status };
			setSelectedStatusCheckbox(checkboxes);
			updateFilters(filter);
		}
	};

	const changePlacesCheckbox = (checkboxes: TCheckbox[] | []) => {
		if (!checkboxes.length) {
			delete filters.places;
			resetFilters({ newFilters: filters, withRequest: false });
		} else {
			const places = checkboxes.map(checkbox => checkbox.id);
			const filter: Filter = { places };

			setSelectedPlacesCheckbox(checkboxes);
			updateFilters(filter);
		}
	};

	const changeConfirmed = (checkbox: TCheckbox | null) => {
		if (!checkbox) {
			delete filters.is_confirmed;
			resetFilters({ newFilters: filters, withRequest: false });
		} else {
			const is_confirmed = checkbox.id;
			const filter: Filter = { is_confirmed };
			setSelectedConfirmedCheckbox({
				id: is_confirmed,
				name: is_confirmed ? 'Да' : 'Нет',
			});
			updateFilters(filter);
		}
	};

	const getOrdersByFilter = () => {
		fetchDataWithDispatch();
		closeModal();
	};

	const reset = () => {
		setResourcesOptions([]);
		setTagsOptions([]);
		setSelectedStatusCheckbox([]);
		setSelectedPlacesCheckbox([]);
		setSelectedConfirmedCheckbox(null);
		const newFilters: Filter = {
			dt_start__gte: filters.dt_start__gte,
			dt_end__lte: filters.dt_end__lte,
		};
		resetFilters({ newFilters });
		closeModal();
	};

	useEffect(() => {
		if (!initComponentRef.current && useResources) {
			dispatch(getResources());
			initComponentRef.current = true;
		}
	}, [dispatch, useResources]);

	useEffect(() => {
		if (filters) {
			if (filters.appointment__resources) {
				const resourcesOptions = filters.appointment__resources.map(
					appointmentResource => {
						const resourceName =
							resourcesNames.get(appointmentResource);
						return {
							label: resourceName,
							value: appointmentResource,
						};
					},
				);
				setResourcesOptions(resourcesOptions);
			} else {
				setResourcesOptions([]);
			}

			if (filters.tags) {
				const tagsOptions = filters.tags.map(tag => {
					const newTag = tagsNamesBySlug.get(tag);
					return {
						label: newTag?.name || '',
						value: newTag?.color || '',
					};
				});

				setTagsOptions(tagsOptions);
			} else {
				setTagsOptions([]);
			}

			if (!filters.places) {
				setSelectedPlacesCheckbox([]);
			}

			if (filters.status) {
				const statuses = filters.status.map(status => {
					return {
						id: status,
						name: statusesMap.get(status) as string,
					};
				});

				setSelectedStatusCheckbox(statuses);
			} else {
				setSelectedStatusCheckbox([]);
			}

			if (!filters.is_confirmed) {
				setSelectedConfirmedCheckbox(null);
			}
		}
	}, [filters, resourcesNames, tagsForOrderMap, tagsNamesBySlug]);

	useEffect(() => {
		if (usePlaces) {
			dispatch(getPlaces());
		}
	}, [dispatch, usePlaces]);

	return {
		filters,
		resourcesOptions,
		tagsOptions,
		places,
		selectedResourcesOptions,
		selectedTagsOptions,
		selectedStatusCheckbox,
		selectedPlacesCheckbox,
		selectedConfirmedCheckbox,
		fetchDataWithDispatch,
		changeResources,
		changeTags,
		changeParticipantsStart,
		changeParticipantsEnd,
		changeStatusCheckbox,
		changePlacesCheckbox,
		changeConfirmed,
		getOrdersByFilter,
		reset,
	};
};
