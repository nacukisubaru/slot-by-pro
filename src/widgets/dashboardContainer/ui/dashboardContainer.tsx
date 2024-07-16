import { Header } from "widgets/header";
import { FC, ReactNode, useEffect } from "react";
import { useAppDispatch } from "shared/lib/store";
import { authorize } from "entities/user/auth";
import { GlobalStyle } from "shared/ui/globalStyles";
import { useLocation } from "react-router-dom";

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
    }, [dispatch]);

    return (
        <>
            <Header />
            <GlobalStyle route={location.pathname} />
            {children}
        </>
    );
}