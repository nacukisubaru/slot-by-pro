import { FC } from 'react';
import { IconButton } from '../iconButton';
import { DEFAULT_BG_COLOR, MAIN_COLOR } from 'shared/consts';
import penIcon from 'assets/icons/pen-icon.svg';
import penWhiteIcon from 'assets/icons/pen-white-icon.svg';

interface PenIconButtonProps {
	onClick: () => void;
	backgroundMain?: boolean;
}

export const PenIconButton: FC<PenIconButtonProps> = ({
	onClick,
	backgroundMain = false,
}) => {
	return (
		<IconButton
			role="pen-button"
			iconSrc={backgroundMain ? penWhiteIcon : penIcon}
			onClick={onClick}
			styles={{
				background: backgroundMain ? MAIN_COLOR : DEFAULT_BG_COLOR,
			}}
		/>
	);
};
