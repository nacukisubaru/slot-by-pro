import { FC, ReactNode } from 'react';
import { CircleButton } from './style';

interface ProfileButton {
	children: ReactNode;
	onClick?: () => void;
}

export const ProfileButton: FC<ProfileButton> = ({ children, onClick }) => {
	return <CircleButton onClick={onClick}>{children}</CircleButton>;
};
