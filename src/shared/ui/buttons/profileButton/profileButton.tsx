import { FC, ReactNode } from "react";
import { CircleButton } from "./style";

interface ProfileButton {
    children: ReactNode
}

export const ProfileButton: FC<ProfileButton> = ({children}) => {
    return (
        <CircleButton>{children}</CircleButton>
    );
}