import { Preloader } from "shared/ui/spinner";
import { PreloaderContainer } from "../styles/preloader";

export const OrderPanelPreloader = () => {
    return (
        <PreloaderContainer>
            <Preloader />
        </PreloaderContainer>
    );
}