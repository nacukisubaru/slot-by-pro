import { TDay } from "shared/types";

export type SelectDayFunction = (day: TDay) => Promise<any> | void;

export interface SelectDayRef {
    current: SelectDayFunction
}