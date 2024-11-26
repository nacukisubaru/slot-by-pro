import { ModalProvider } from 'shared/ui/modal';
import { SelectTag } from 'shared/ui/select/selectTag';
import { Typography, withTypographyContainer } from 'shared/ui/typography';
import { CheckboxList } from 'shared/ui/checkbox';
import {
	OrderCheckboxFilters,
	OrderResourcesGuestsFilters,
	Status,
	statusesMap,
	useOrderFilter,
} from 'entities/orders';
import { FilterCard } from 'shared/ui/pagination';
import { MarginBottom } from './styles';
import { useAppSelector } from 'shared/lib/store';
import { selectPlacesNames } from 'entities/toolbar/places';
import { selectOrderTagsNames } from 'entities/tags';
import { selectResourcesNames } from 'entities/hallmap';
import { TNameMapValue } from 'shared/lib/pagination/types';
import { FilterManager } from 'features/filterManager';

const Label = withTypographyContainer(Typography);

export const OrderFilterPanel = () => {
	const resourcesNames = useAppSelector(selectResourcesNames);
	const placesNames = useAppSelector(selectPlacesNames);
	const tagsNames = useAppSelector(selectOrderTagsNames);

	const {
		filters,
		resourcesOptions,
		tagsOptions,
		places,
		selectedResourcesOptions,
		selectedTagsOptions,
		selectedStatusCheckbox,
		selectedPlacesCheckbox,
		selectedConfirmedCheckbox,
		changeResources,
		changeTags,
		changeParticipantsStart,
		changeParticipantsEnd,
		changeStatusCheckbox,
		changePlacesCheckbox,
		changeConfirmed,
		reset,
	} = useOrderFilter();

	const nameMap = new Map<string, TNameMapValue>([
		[
			'appointment__resources',
			{ name: 'Столы ', namesMap: resourcesNames },
		],
		['participants_count__gte', { name: 'Гости' }],
		['participants_count__lte', { name: 'Гости' }],
		['tags', { name: 'Теги', namesMap: tagsNames }],
		[
			'status',
			{
				name: 'Статус',
				namesMap: statusesMap,
			},
		],
		['places', { name: 'Зал', namesMap: placesNames }],
		[
			'is_confirmed',
			{
				name: 'Подтверждено',
				namesMap: new Map([
					['true', 'Да'],
					['false', 'Нет'],
				]),
			},
		],
	]);

	const getDefaultFilters = () => {
		const status: Status[] = ['appointed', 'visit_started'];
		return { status };
	};

	return (
		<ModalProvider>
			<FilterCard reset={reset} defaultFilters={getDefaultFilters()}>
				<OrderResourcesGuestsFilters
					guestsCountStart={filters.participants_count__gte}
					guestsCountEnd={filters.participants_count__lte}
					resourcesOptions={resourcesOptions}
					selectedResourcesOptions={selectedResourcesOptions}
					changeResources={changeResources}
					changeParticipantsStart={changeParticipantsStart}
					changeParticipantsEnd={changeParticipantsEnd}
				/>

				<OrderCheckboxFilters
					places={places}
					changePlacesCheckbox={changePlacesCheckbox}
					selectedPlacesCheckbox={selectedPlacesCheckbox}
					changeStatusCheckbox={changeStatusCheckbox}
					selectedStatusCheckbox={selectedStatusCheckbox}
				/>

				<MarginBottom>
					<div>
						<Label colorVariant={'main'} isBold={true}>
							Теги бронирования
						</Label>
						<SelectTag
							options={tagsOptions}
							value={selectedTagsOptions}
							onSelect={changeTags}
							placeholder="Выберите тэги"
						/>
					</div>
				</MarginBottom>

				<MarginBottom>
					<Label colorVariant={'main'} isBold={true}>
						Подтверждено
					</Label>
					<CheckboxList
						checkboxes={[
							{
								id: 'true',
								name: 'Да',
							},
							{
								id: 'false',
								name: 'Нет',
							},
						]}
						flexSetting={{ direction: 'row', gap: '10px' }}
						changeCheckbox={changeConfirmed}
						defaultValue={selectedConfirmedCheckbox}
					/>
				</MarginBottom>
			</FilterCard>

			<FilterManager
				dateFilter={{
					start: 'dt_start__gte',
					end: 'dt_end__lte',
				}}
				filterTagsNames={nameMap}
				defaultFilters={getDefaultFilters()}
				showStat
			/>
		</ModalProvider>
	);
};
