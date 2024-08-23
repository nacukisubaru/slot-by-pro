import { ChangeEvent, useEffect, useRef, useState } from 'react';
import {
	getResources,
	selectResourcesNames,
	selectResourcesOptions,
} from 'entities/hallmap';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { Option } from 'shared/types';

import { usePaginationFilter } from 'shared/lib/pagination';

import { MultiValue } from 'react-select';
import { selectOrderTagsOptions, selectTagsForOrderMap } from 'entities/tags';
import { TCheckbox } from 'shared/ui/checkbox';
import { getPlaces } from 'entities/toolbar/places/model/placesThunk';
import { selectPlaces } from 'entities/toolbar/places/model/selectors';
import { Filter, statusesMap } from 'entities/orders';

export const useOrderFilter = () => {
    const dispatch = useAppDispatch();
    const resourcesOptions: Option[] = useAppSelector(selectResourcesOptions);
    const tagsOptions = useAppSelector(selectOrderTagsOptions);
    const tagsForOrderMap = useAppSelector(selectTagsForOrderMap);
    const places = useAppSelector(selectPlaces);

    const initComponentRef = useRef(false);
    const { updateFilters, fetchDataWithDispatch, resetFilters } =
        usePaginationFilter();
    const filters = usePaginationFilter().filters as unknown as Filter;
    const resourcesNames = useAppSelector(selectResourcesNames);
    const [selectedResourcesOptions, setResourcesOptions] = useState<
        Option[] | []
    >([]);
    const [selectedTagsOptions, setTagsOptions] = useState<Option[] | []>([]);

    const [selectedStatusCheckbox, setSelectedStatusCheckbox] = useState<
        TCheckbox[] | []
    >();
    
    const [selectedPlacesCheckbox, setSelectedPlacesCheckbox] = useState<
        TCheckbox | undefined
    >();

    useEffect(() => {
        if (!initComponentRef.current) {
            dispatch(getResources());
            initComponentRef.current = true;
        }
    }, [dispatch]);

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
        const tags = tagsOptions.map(tag => tag.label);
        if (!tags.length) {
            delete filters.tags;
            resetFilters({ newFilters: filters, withRequest: false });
        } else {
            updateFilters({ tags });
        }
    };

    const changeParticipantsStart = (event: ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value;
        const filter: Filter = { participants_count__gte: value };
        updateFilters(filter);
    };

    const changeParticipantsEnd = (event: ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value;
        const filter: Filter = { participants_count__lte: value };
        updateFilters(filter);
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

    const changePlacesCheckbox = (checkbox: TCheckbox | null) => {
        if (checkbox) {
            const place = checkbox.name;
            const filter: Filter = { place };

            setSelectedPlacesCheckbox(checkbox);
            updateFilters(filter);
        } else {
            delete filters.place;
            resetFilters({ newFilters: filters, withRequest: false });
        }
    };

    const getOrdersByFilter = () => {
        fetchDataWithDispatch();
    };

    const reset = () => {
        setResourcesOptions([]);
        setTagsOptions([]);
        setSelectedStatusCheckbox([]);
        setSelectedPlacesCheckbox(undefined);
        const newFilters: Filter = {
            dt_start__gte: filters.dt_start__gte,
            dt_end__lte: filters.dt_end__lte,
        };
        resetFilters({ newFilters });
    };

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
                    const value = tagsForOrderMap.get(tag) || tag;
                    return { label: tag, value };
                });
                setTagsOptions(tagsOptions);
            } else {
                setTagsOptions([]);
            }

            if (!filters.place) {
                setSelectedPlacesCheckbox(undefined);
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
        }
    }, [filters, resourcesNames, tagsForOrderMap]);

    useEffect(() => {
        dispatch(getPlaces());
    }, [dispatch]);

    return {
        filters,
        resourcesOptions,
        tagsOptions,
        places,
        selectedResourcesOptions,
        selectedTagsOptions,
        selectedStatusCheckbox,
        selectedPlacesCheckbox,
        changeResources,
        changeTags,
        changeParticipantsStart,
        changeParticipantsEnd,
        changeStatusCheckbox,
        changePlacesCheckbox,
        getOrdersByFilter,
        reset
    };
}