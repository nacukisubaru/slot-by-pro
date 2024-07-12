import { FC, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { IconButton } from "shared/ui/buttons/iconButtons/iconButton";
import { IconButtonStyles } from "../buttons/iconButtons/iconButton/iconButton";

export interface IMenuItem {
    link: string
    iconSrc: string
    iconSrcActive: string
    iconButtonStyles?: IconButtonStyles
}

export const MenuItem: FC<IMenuItem> = ({iconSrc, link, iconSrcActive, iconButtonStyles}) => {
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
            <li>
                <IconButton 
                    iconSrc={isActive ? iconSrcActive : iconSrc} 
                    isPrimary={isActive}
                    styles={{...iconButtonStyles, background: 'white'}}
                />
            </li>
        </Link>
    );
}