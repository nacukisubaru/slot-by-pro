import { FREE_SLOT, MAIN_COLOR, BOOKED_SLOT } from "shared/consts/styleValues";

export type TColorSlot = typeof MAIN_COLOR | typeof FREE_SLOT | typeof BOOKED_SLOT;
export type TColorText = "main" | "danger" | "default";