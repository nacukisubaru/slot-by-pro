import { FC, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { IconButton } from "shared/ui/buttons/iconButton";
import { Item } from "./style";

export interface IMenuItem {
    link: string
    iconSrc: string
    iconSrcActive: string
}

export const MenuItem: FC<IMenuItem> = ({iconSrc, link, iconSrcActive}) => {
    const [isActive, setActive] = useState<boolean>(false);
    const location = useLocation();
   
    useEffect(() => {
        if (link === location.pathname) {
            setActive(true);
        } else {
            setActive(false);
        }
    }, [link, location.pathname]);

    return (
        <Link to={link} role="menu-item">
            <Item>
                <IconButton iconSrc={isActive ? iconSrcActive : iconSrc} isPrimary={isActive}/>
            </Item>
        </Link>
    );
}