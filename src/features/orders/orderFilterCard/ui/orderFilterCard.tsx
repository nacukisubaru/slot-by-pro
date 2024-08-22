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
	SelectTagsContainer,
} from './styles';
import { InputText } from 'shared/ui/Inputs/Input';
import { Flex } from 'shared/ui/flex';
import { Typography } from 'shared/ui/typography';
import { ButtonContained } from 'shared/ui/buttons/buttonContained';
import { ButtonOutlined } from 'shared/ui/buttons/buttonOutlined';
import { usePaginationFilter } from 'shared/lib/pagination';
import { Filter } from './types';
import { MultiValue } from 'react-select';

export const OrderFilterCard = () => {
	const dispatch = useAppDispatch();
	const resourcesOptions: Option[] = useAppSelector(selectResourcesOptions);
	const initComponentRef = useRef(false);
	const { updateFilters, fetchDataWithDispatch, resetFilters } =
		usePaginationFilter();
	const filters = usePaginationFilter().filters as unknown as Filter;
	const resourcesNames = useAppSelector(selectResourcesNames);
	const [selectedResourcesOptions, setResourcesOptions] = useState<
		Option[] | []
	>([]);

	useEffect(() => {
		if (!initComponentRef.current) {
			dispatch(getResources());
			initComponentRef.current = true;
		}
	}, [dispatch]);

	const changeResources = (resources: MultiValue<Option>) => {
		const resourcesIds = resources.map(resource => resource.value);
		updateFilters({ appointment__resources: resourcesIds });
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

	const getOrdersByFilter = () => {
		fetchDataWithDispatch();
	};

	const reset = () => {
		setResourcesOptions([]);
		const newFilters: Filter = {
			dt_start__gte: filters.dt_start__gte,
			dt_end__lte: filters.dt_end__lte,
		};
		resetFilters(newFilters);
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
			}
		}
	}, [filters, resourcesNames]);

	return (
		<Modal>
			<div style={{ width: '595px', height: '573px' }}>
				<BasicCard variant={'main'}>
					<OrderFilterCardHeader />
					<FiltersContainer>
						<GuestsAndTagsFilters>
							<Flex $gap="5px" $alignItems="center">
								<InputTextContainer>
									<InputText
										type="number"
										onChange={changeParticipantsStart}
										value={
											filters.participants_count__gte ||
											''
										}
									/>
								</InputTextContainer>
								<Typography mode={'large'}>—</Typography>
								<InputTextContainer>
									<InputText
										type="number"
										onChange={changeParticipantsEnd}
										value={
											filters.participants_count__lte ||
											''
										}
									/>
								</InputTextContainer>
							</Flex>
							<SelectTagsContainer>
								<SelectTag
									options={resourcesOptions}
									value={selectedResourcesOptions}
									tagColor={MAIN_COLOR}
									onSelect={changeResources}
								/>
							</SelectTagsContainer>
						</GuestsAndTagsFilters>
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
