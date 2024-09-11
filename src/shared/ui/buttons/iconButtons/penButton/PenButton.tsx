import { FC } from 'react';
import { IconButton } from '../iconButton';
import { MAIN_COLOR } from 'shared/consts';
import penIcon from 'assets/icons/pen-icon.svg';
import penWhiteIcon from 'assets/icons/pen-white-icon.svg';

interface PenIconButtonProps {
	onClick: () => void;
	backgroundMain?: boolean;
	hide?: boolean;
}

export const PenIconButton: FC<PenIconButtonProps> = ({
	onClick,
	backgroundMain = false,
	hide = false,
}) => {
	return (
		<IconButton
			role="pen-button"
			iconSrc={backgroundMain ? penWhiteIcon : penIcon}
			hide={hide}
			onClick={onClick}
			styles={{
				background: backgroundMain ? MAIN_COLOR : 'transparent',
			}}
		/>
	);
};
