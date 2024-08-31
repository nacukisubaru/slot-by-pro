import { Place } from "entities/toolbar/places";
import { TCheckbox } from "shared/ui/checkbox";
import { Option } from 'shared/types';
import { MultiValue } from 'react-select';

export interface OrderGuestsFilterProps {
	guestsCountStart?: string;
	guestsCountEnd?: string;
    changeParticipantsStart: (count: string) => void;
	changeParticipantsEnd: (count: string) => void;
}

export interface OrderResourcesGuestsFiltersProps extends OrderGuestsFilterProps {
	resourcesOptions: Option[];
	selectedResourcesOptions: Option[] | [];
	changeResources: (resources: MultiValue<Option>) => void;
}

export interface OrderCheckboxFiltersProps {
	places: Place[];
	selectedPlacesCheckbox: TCheckbox[] | [];
	selectedStatusCheckbox: TCheckbox[] | [];
	changePlacesCheckbox: (checkbox: TCheckbox[] | []) => void;
	changeStatusCheckbox: (checkboxes: TCheckbox[] | []) => void;
}
