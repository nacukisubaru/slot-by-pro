import { Header } from "widgets/header";
import { FC, ReactNode, useEffect, useRef } from "react";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { authorize } from "entities/user/auth";
import { ModalProvider } from "shared/ui/modal";
import { Booking } from "widgets/booking";
import { OrderInfoProvider } from "entities/orders";
import { getTagsForOrder, getTagsForPerson, selectTagsForOrder, selectTagsForPerson } from "entities/tags";

interface DashboardContainer {
    children: ReactNode
}

export const DashboardContainer: FC<DashboardContainer> = ({ children }) => {
    const dispatch = useAppDispatch();
    const tagsForOrder = useAppSelector(selectTagsForOrder);
    const tagsForPerson = useAppSelector(selectTagsForPerson);
    
    const prevTagsForOrder = useRef<typeof tagsForOrder | null>(null);
    const prevTagsForPerson = useRef<typeof tagsForPerson | null>(null);

    useEffect(() => {
        if (!localStorage.getItem('access')) {
            dispatch(authorize({ username: 'admin', password: 'admin' }));
        }
    }, [dispatch]);

    useEffect(() => {
        if (!tagsForPerson.length && prevTagsForPerson.current !== tagsForPerson) {
            dispatch(getTagsForPerson());
        }
    
        if (!tagsForOrder.length && prevTagsForOrder.current !== tagsForOrder) {
            dispatch(getTagsForOrder());
        }

        prevTagsForOrder.current = tagsForOrder;
        prevTagsForPerson.current = tagsForPerson;

    }, [
        dispatch, prevTagsForOrder, 
        prevTagsForPerson, tagsForOrder, 
        tagsForPerson
    ]);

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