import { Header } from "widgets/header";
import { Container } from "./styles";
import { FC, ReactNode, useEffect } from "react";
import { authorize } from "entities/user/auth/model/authThunk";
import { useAppDispatch } from "shared/lib/store";

interface DashboardContainer {
    children: ReactNode
}

export const DashboardContainer: FC<DashboardContainer> = ({ children }) => {
    const dispatch = useAppDispatch();
    useEffect(() => {
       const data = dispatch(authorize({username: 'admin', password: 'admin'}));
        console.log(data);
    }, []);

    return (
        <Container>
            <Header />
            {children}
        </Container>
    );
}