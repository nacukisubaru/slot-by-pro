import { PersonData } from "../model/types";

export interface PersonContextType {
    person: PersonData | null;
    setPerson: (person: PersonData) => void;
}