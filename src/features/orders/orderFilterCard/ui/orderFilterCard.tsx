import { BasicCard } from 'shared/ui/cards/basicCard';
import { Modal } from 'shared/ui/modal';
import { OrderFilterCardHeader } from './header/orderFilterCardHeader';
import { ChangeEvent, useEffect, useRef, useState } from 'react';
import {
	getResources,
	selectResourcesNames,
	selectResourcesOptions,
} from 'entities/hallmap';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { SelectTag } from 'shared/ui/select/selectTag';
import { Option } from 'shared/types';
import { MAIN_COLOR } from 'shared/consts';
import {
	ButtonsContainer,
	FiltersContainer,
	GuestsAndTagsFilters,
	InputTextContainer,
	MarginBottom,
	SelectTagsContainer,
} from './styles';
import { InputText } from 'shared/ui/Inputs/Input';
import { Flex } from 'shared/ui/flex';
import { Typography, withTypographyContainer } from 'shared/ui/typography';
import { ButtonContained } from 'shared/ui/buttons/buttonContained';
import { ButtonOutlined } from 'shared/ui/buttons/buttonOutlined';
import { usePaginationFilter } from 'shared/lib/pagination';

import { MultiValue } from 'react-select';
import { selectOrderTagsOptions, selectTagsForOrderMap } from 'entities/tags';
import { CheckboxList, TCheckbox } from 'shared/ui/checkbox';
import { getPlaces } from 'entities/toolbar/places/model/placesThunk';
import { selectPlaces } from 'entities/toolbar/places/model/selectors';
import { Filter, statusesMap } from 'entities/orders';

const Label = withTypographyContainer(Typography);

export const OrderFilterCard = () => {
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
		console.log({ filters });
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

	return (
		<Modal>
			<div style={{ width: '595px', height: '573px' }}>
				<BasicCard variant={'main'}>
					<OrderFilterCardHeader />
					<FiltersContainer>
						<GuestsAndTagsFilters>
							<div>
								<Label colorVariant={'main'} isBold={true}>
									Количество гостей
								</Label>
								<Flex $gap="5px" $alignItems="center">
									<InputTextContainer>
										<InputText
											type="number"
											onChange={changeParticipantsStart}
											value={
												filters.participants_count__gte
											}
											$textIndent="15px"
										/>
									</InputTextContainer>
									<Typography mode={'large'}>—</Typography>
									<InputTextContainer>
										<InputText
											type="number"
											onChange={changeParticipantsEnd}
											value={
												filters.participants_count__lte
											}
											$textIndent="15px"
										/>
									</InputTextContainer>
								</Flex>
							</div>
							<SelectTagsContainer>
								<Label colorVariant={'main'} isBold={true}>
									Стол
								</Label>
								<SelectTag
									options={resourcesOptions}
									value={selectedResourcesOptions}
									tagColor={MAIN_COLOR}
									onSelect={changeResources}
								/>
							</SelectTagsContainer>
						</GuestsAndTagsFilters>

						<MarginBottom>
							<Flex $justify="space-between">
								<div>
									<Label colorVariant={'main'} isBold={true}>
										Зал
									</Label>
									<CheckboxList
										checkboxes={places}
										changeCheckbox={changePlacesCheckbox}
										defaultValue={selectedPlacesCheckbox}
									/>
								</div>

								<div>
									<Label colorVariant={'main'} isBold={true}>
										Статус
									</Label>
									<CheckboxList
										checkboxes={[
											{
												id: 'visit_started',
												name: 'Подтвержден',
											},
											{
												id: 'visit_ended',
												name: 'Не подтвержден',
											},
											{
												id: 'waiting_list',
												name: 'Ожидается',
											},
										]}
										multi={true}
										changeCheckboxes={changeStatusCheckbox}
										defaultValue={selectedStatusCheckbox}
									/>
								</div>
							</Flex>
						</MarginBottom>

						<MarginBottom>
							<div>
								<Label colorVariant={'main'} isBold={true}>
									Теги бронирования
								</Label>
								<SelectTag
									options={tagsOptions}
									value={selectedTagsOptions}
									onSelect={changeTags}
								/>
							</div>
						</MarginBottom>

						<ButtonsContainer>
							<Flex
								$justify="center"
								$direction="column"
								$gap="10px"
							>
								<ButtonContained onClick={getOrdersByFilter}>
									Применить
								</ButtonContained>
								<ButtonOutlined onClick={reset}>
									Сбросить
								</ButtonOutlined>
							</Flex>
						</ButtonsContainer>
					</FiltersContainer>
				</BasicCard>
			</div>
		</Modal>
	);
};
