import { SelectTag } from 'shared/ui/select/selectTag';
import { MAIN_COLOR } from 'shared/consts';
import {
	GuestsAndTagsFilters,
	InputTextContainer,
	SelectTagsContainer,
} from '../styles';
import { InputText } from 'shared/ui/Inputs/Input';
import { Flex } from 'shared/ui/flex';
import { Typography, withTypographyContainer } from 'shared/ui/typography';
import { ChangeEvent, FC } from 'react';
import { Filter } from 'entities/orders';
import { Option } from 'shared/types';
import { MultiValue } from 'react-select';

const Label = withTypographyContainer(Typography);

interface OrderResourcesGuestsFiltersProps {
	filters: Filter;
	resourcesOptions: Option[];
	selectedResourcesOptions: Option[] | [];
	changeResources: (resources: MultiValue<Option>) => void;
	changeParticipantsStart: (event: ChangeEvent<HTMLInputElement>) => void;
	changeParticipantsEnd: (event: ChangeEvent<HTMLInputElement>) => void;
}

export const OrderResourcesGuestsFilters: FC<
	OrderResourcesGuestsFiltersProps
> = ({
	filters,
	resourcesOptions,
	selectedResourcesOptions,
	changeResources,
	changeParticipantsStart,
	changeParticipantsEnd,
}) => {
	return (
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
							value={filters.participants_count__gte}
							$textIndent="15px"
						/>
					</InputTextContainer>
					<Typography mode={'large'}>—</Typography>
					<InputTextContainer>
						<InputText
							type="number"
							onChange={changeParticipantsEnd}
							value={filters.participants_count__lte}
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
	);
};
