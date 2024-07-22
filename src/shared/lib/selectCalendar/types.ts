import { ReactNode } from "react"
import { ControlProps, GroupBase } from "react-select"

export interface MenuCalendarContextType {
    dateString: string,
    setDateString: (dateString: string) => void
    toggleCalendarMenu: () => void
    isOpenCalendar: boolean
}

export interface SelectCalendarProviderProps {
    children: ReactNode
};

interface Option {
    value: string;
    label: string;
}

export type TControlProps = ControlProps<Option, false, GroupBase<Option>>;