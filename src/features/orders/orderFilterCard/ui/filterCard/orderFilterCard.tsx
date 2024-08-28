import { BasicCard } from 'shared/ui/cards/basicCard';
import { Modal } from 'shared/ui/modal';
import { OrderFilterCardHeader } from '../header/orderFilterCardHeader';
import { SelectTag } from 'shared/ui/select/selectTag';
import { ButtonsContainer, FiltersContainer, MarginBottom } from '../styles';
import { Flex } from 'shared/ui/flex';
import { Typography, withTypographyContainer } from 'shared/ui/typography';
import { ButtonContained } from 'shared/ui/buttons/buttonContained';
import { ButtonOutlined } from 'shared/ui/buttons/buttonOutlined';
import { useOrderFilter } from '../../lib/hooks/useOrderFilter';
import { OrderCheckboxFilters } from '../filters/orderCheckboxFilters';
import { OrderResourcesGuestsFilters } from '../filters/orderResourcesGuestsFilters';
import { CheckboxList } from 'shared/ui/checkbox';
import { FilterCard } from './styles';

const Label = withTypographyContainer(Typography);

export const OrderFilterCard = () => {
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
		getOrdersByFilter,
		reset,
	} = useOrderFilter();

	return (
		<Modal>
			<FilterCard>
				<BasicCard variant={'main'}>
					<OrderFilterCardHeader />
					<FiltersContainer>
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
			</FilterCard>
		</Modal>
	);
};
