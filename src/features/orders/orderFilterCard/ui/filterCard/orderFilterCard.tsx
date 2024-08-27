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
import { OrderCheckboxFilters } from './orderCheckboxFilters';
import { OrderResourcesGuestsFilters } from './orderResourcesGuestsFilters';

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
		changeResources,
		changeTags,
		changeParticipantsStart,
		changeParticipantsEnd,
		changeStatusCheckbox,
		changePlacesCheckbox,
		getOrdersByFilter,
		reset,
	} = useOrderFilter();

	return (
		<Modal>
			<div style={{ width: '595px', height: '573px' }}>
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
									placeholder='Выберите тэги'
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
