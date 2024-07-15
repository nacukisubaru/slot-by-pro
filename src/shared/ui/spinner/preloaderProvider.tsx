import { useEffect, useState } from "react";
import { Preloader } from "./styles";
import styled from "styled-components";
import { WithPreloaderHOC } from "./types";

export function withPreloader<P extends WithPreloaderHOC>(
    Component: React.ComponentType<P>,
    PreloaderSpinnerContainer: React.ComponentType<any> = styled.div``,
    PreloaderSpinner: React.ComponentType<any> = Preloader,
) {
    return (props: Omit<P, keyof WithPreloaderHOC> & WithPreloaderHOC) => {
        const [showPreloader, setShowPreloader] = useState(true);
        const {isLoading, error, ...restProps} = props;

        useEffect(() => {
           
            let timer: NodeJS.Timeout;
            if (isLoading) {
                setShowPreloader(true);
            } else {
                timer = setTimeout(() => {
                    setShowPreloader(false);
                }, 500);
            }

            return () => clearTimeout(timer);
            
        }, [isLoading]);

        return (<>
            {showPreloader ? (
                <PreloaderSpinnerContainer>
                    <PreloaderSpinner />
                </PreloaderSpinnerContainer>
            ) : !error && (
                <Component {...(restProps as P)} />
            )}

            {error && (
                <div>Извините кажется произошла ошибка</div>
            )}
        </>);
    }
}