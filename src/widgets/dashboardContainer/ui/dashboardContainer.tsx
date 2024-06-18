import { Header } from "widgets/header";
import { Container } from "./styles";
import { FC, ReactNode, useEffect } from "react";
import { useAppDispatch } from "shared/lib/store";
import { authorize } from "entities/user/auth";

interface DashboardContainer {
    children: ReactNode
}

export const DashboardContainer: FC<DashboardContainer> = ({ children }) => {
    const dispatch = useAppDispatch();
    useEffect(() => {
        if (!localStorage.getItem('access')) {
            dispatch(authorize({username: 'admin', password: 'admin'}));
        }
    }, []);

    return (
        <Container>
            <Header />
            {children}
        </Container>
    );
}