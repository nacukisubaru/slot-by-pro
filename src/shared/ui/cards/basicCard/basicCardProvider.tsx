import { FC, ReactNode, useState } from "react";
import { BasicCardContext } from "shared/lib/basicCard";


interface BasicCardProviderProps {
    children: ReactNode;
}

export const BasicCardProvider: FC<BasicCardProviderProps> = ({ children }) => {
    const [isCardVisible, setIsCardVisible] = useState(false);

    const showCard = () => setIsCardVisible(true);
    const hideCard = () => setIsCardVisible(false);
    
    return (
        <BasicCardContext.Provider value={{ showCard, hideCard, isCardVisible }}>
            {children}
        </BasicCardContext.Provider>
    );
};