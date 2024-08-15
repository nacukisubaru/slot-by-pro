import { Header } from "widgets/header";
import { FC, ReactNode, useEffect } from "react";
import { useAppDispatch } from "shared/lib/store";
import { authorize } from "entities/user/auth";
import { ModalProvider } from "shared/ui/modal";
import { Booking } from "widgets/booking";
import { OrderInfoProvider } from "entities/orders";

interface DashboardContainer {
    children: ReactNode
}

export const DashboardContainer: FC<DashboardContainer> = ({ children }) => {
    const dispatch = useAppDispatch();
    
    useEffect(() => {
        if (!localStorage.getItem('access')) {
            dispatch(authorize({ username: 'admin', password: 'admin' }));
        }
    }, [dispatch]);

    return (
        <ModalProvider>
            <Header />
            <OrderInfoProvider>
                {children}
                <Booking />
            </OrderInfoProvider>
        </ModalProvider>
    );
}