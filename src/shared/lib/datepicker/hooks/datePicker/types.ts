import { TDaysRange } from "shared/types";

export interface useDatePickerParams {
	select?: (date: Date) => void | Promise<any>;
	selectRange?: (date: TDaysRange) => void;
}

export type TimeRange = {
    from: string | undefined;
    to?: string | undefined;
};