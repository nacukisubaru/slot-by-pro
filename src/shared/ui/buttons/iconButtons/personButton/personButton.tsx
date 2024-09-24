import { IconButton } from '../iconButton';
import personIcon from 'assets/icons/person.svg';
import { MAIN_COLOR } from 'shared/consts';

export const PersonButton = () => {
	return (
		<IconButton
			role="person-button"
			iconSrc={personIcon}
			styles={{ background: MAIN_COLOR }}
		/>
	);
};
