import { MarginBottom } from '../styles';
import { Flex } from 'shared/ui/flex';
import { Typography, withTypographyContainer } from 'shared/ui/typography';
import { CheckboxList, TCheckbox } from 'shared/ui/checkbox';
import { FC } from 'react';
import { Place } from 'entities/toolbar/places';

const Label = withTypographyContainer(Typography);

interface OrderCheckboxFiltersProps {
	places: Place[];
	changePlacesCheckbox: (checkbox: TCheckbox[] | []) => void;
	selectedPlacesCheckbox: TCheckbox[] | [];
	changeStatusCheckbox: (checkboxes: TCheckbox[] | []) => void;
	selectedStatusCheckbox: TCheckbox[] | [];
}

export const OrderCheckboxFilters: FC<OrderCheckboxFiltersProps> = ({
	places,
	changePlacesCheckbox,
	selectedPlacesCheckbox,
	changeStatusCheckbox,
	selectedStatusCheckbox,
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
