import { useEffect, useState } from "react";
import { Preloader } from "./styles";
import styled from "styled-components";

export const withPreloader = (
    Component: React.ComponentType<any>,
    PreloaderSpinnerContainer: React.ComponentType<any> = styled.div``,
    PreloaderSpinner: React.ComponentType<any> = Preloader,
) => {
    return (props: any) => {
        const [showPreloader, setShowPreloader] = useState(true);
        const {isLoading, error} = props;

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
                <Component {...props} />
            )}

            {error && (
                <div>Извините кажется произошла ошибка</div>
            )}
        </>);
    }
}