import { Header } from "widgets/header";
import { Container } from "./styles";
import { FC, ReactNode } from "react";

interface DashboardContainer {
    children: ReactNode
}

export const DashboardContainer: FC<DashboardContainer> = ({ children }) => {
    return (
        <Container>
            <Header />
            {children}
        </Container>
    );
}