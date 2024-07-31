import { ReactNode, useState } from "react";
import { PersonContext } from "../lib/helpers/personContext";
import { PersonData } from "../model/types";

export const PersonProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [person, setPerson] = useState<PersonData | null>(null);

    return (
        <PersonContext.Provider value={{ person, setPerson }}>
            {children}
        </PersonContext.Provider>
    );
};