import { FC } from "react";
import { IconButton } from "../iconButton";
import filterIcon from 'assets/icons/filter-icon.svg';

interface FilterIconButtonProps {
	onClick: () => void;
	styles?: {
		iconHeight: string;
		width?: string;
		height?: string;
	};
}

export const FilterIconButton: FC<FilterIconButtonProps> = ({
    onClick,
}) => {
    return (
		<IconButton
			role="filter-button"
			iconSrc={filterIcon}
			styles={{
				background: 'white', 
				height: '30px', 
				width: '30px', 
				iconHeight: '17px' 
			}}
			onClick={onClick}
		/>
	);
}