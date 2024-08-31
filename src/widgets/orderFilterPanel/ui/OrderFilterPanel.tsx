import { OrderFilterManager } from 'features/orders/orderFilterManager';
import { ModalProvider } from 'shared/ui/modal';
import { SelectTag } from 'shared/ui/select/selectTag';
import { Typography, withTypographyContainer } from 'shared/ui/typography';
import { CheckboxList } from 'shared/ui/checkbox';
import {
	OrderCheckboxFilters,
	OrderResourcesGuestsFilters,
	useOrderFilter,
} from 'entities/orders';
import { FilterCard } from 'shared/ui/pagination';
import { MarginBottom } from './styles';

const Label = withTypographyContainer(Typography);

export const OrderFilterPanel = () => {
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
	} = useOrderFilter({});

	return (
		<ModalProvider>
			<FilterCard reset={reset}>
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
			<OrderFilterManager />
		</ModalProvider>
	);
};
