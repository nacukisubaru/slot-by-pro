import { Header } from "widgets/header";
import { FC, ReactNode, useEffect } from "react";
import { useAppDispatch } from "shared/lib/store";
import { authorize } from "entities/user/auth";
import { GlobalStyle } from "shared/ui/globalStyles";
import { useLocation } from "react-router-dom";
import { Reservation } from "widgets/reservation/ui/reservation";

interface DashboardContainer {
    children: ReactNode
}

export const DashboardContainer: FC<DashboardContainer> = ({ children }) => {
    const dispatch = useAppDispatch();
    const location = useLocation();
    
    useEffect(() => {
        if (!localStorage.getItem('access')) {
            dispatch(authorize({ username: 'admin', password: 'admin' }));
        }
    }, []);

    return (
        <>
            <Header />
            <Reservation></Reservation>
            <GlobalStyle route={location.pathname} />
            {children}
        </>
    );
}