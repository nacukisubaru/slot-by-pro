import { MarginBottom } from '../styles';
import { Flex } from 'shared/ui/flex';
import { Typography, withTypographyContainer } from 'shared/ui/typography';
import { CheckboxList, TCheckbox } from 'shared/ui/checkbox';
import { FC } from 'react';
import { Place } from 'entities/toolbar/places';

const Label = withTypographyContainer(Typography);

interface OrderCheckboxFiltersProps {
	places: Place[];
	selectedPlacesCheckbox: TCheckbox[] | [];
	selectedStatusCheckbox: TCheckbox[] | [];
	changePlacesCheckbox: (checkbox: TCheckbox[] | []) => void;
	changeStatusCheckbox: (checkboxes: TCheckbox[] | []) => void;
}

export const OrderCheckboxFilters: FC<OrderCheckboxFiltersProps> = ({
	places,
	selectedPlacesCheckbox,
	selectedStatusCheckbox,
	changePlacesCheckbox,
	changeStatusCheckbox,
}) => {
	return (
		<MarginBottom>
			<Flex $justify="space-between">
				<div>
					<Label colorVariant={'main'} isBold={true}>
						Зал
					</Label>
					<CheckboxList
						multi={true}
						checkboxes={places}
						changeCheckboxes={changePlacesCheckbox}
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
								id: 'appointed',
								name: 'Забронировано',
							},
							{
								id: 'visit_started',
								name: 'Гости пришли',
							},
							{
								id: 'visit_ended',
								name: 'Гости ушли',
							},
							{
								id: 'cancelled',
								name: 'Отменено',
							},
						]}
						multi={true}
						changeCheckboxes={changeStatusCheckbox}
						defaultValue={selectedStatusCheckbox}
					/>
				</div>
			</Flex>
		</MarginBottom>
	);
};
