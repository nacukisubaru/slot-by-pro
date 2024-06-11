import { FC, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { IconButton } from "shared/ui/buttons/iconButton";
import { Item } from "./style";

export interface IMenuItem {
    link: string
    iconSrc: string
    iconSrcActive: string
    current: string
    onClick: (link: string) => void
}

export const MenuItem: FC<IMenuItem> = ({iconSrc, link, current, iconSrcActive, onClick}) => {
    const [isActive, setActive] = useState<boolean>(false);
   // const navigate = useNavigate();
    const redirect = () => {
        onClick(link);
        //navigate(link);
    }

    useEffect(() => {
        if (link === current) {
            setActive(true);
        } else {
            setActive(false);
        }
    }, [link, redirect]);

    return (
        <Item onClick={redirect}>
            <IconButton iconSrc={isActive ? iconSrcActive : iconSrc} isPrimary={isActive}/>
        </Item>
    );
}