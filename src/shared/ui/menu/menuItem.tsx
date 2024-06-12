import { FC, useEffect, useLayoutEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { IconButton } from "shared/ui/buttons/iconButton";
import { Item } from "./style";

export interface IMenuItem {
    link: string
    iconSrc: string
    iconSrcActive: string
}

export const MenuItem: FC<IMenuItem> = ({iconSrc, link, iconSrcActive}) => {
    const [isActive, setActive] = useState<boolean>(false);
    const navigate = useNavigate();
    const location = useLocation();

    const redirect = () => {
        navigate(link);
    }
   
    useEffect(() => {
        if (link === location.pathname) {
            setActive(true);
        } else {
            setActive(false);
        }
    }, [link, redirect]);

    return (
        <Item role="menu-item" onClick={redirect}>
            <IconButton iconSrc={isActive ? iconSrcActive : iconSrc} isPrimary={isActive}/>
        </Item>
    );
}