import { useContext } from "react";
import { BasicCardContext } from "../helpers/context";

export const useCard = () => {
    const context = useContext(BasicCardContext);
    if (!context) {
        throw new Error('useCard must be used within an BasicCardProvider');
    }
    return context;
};