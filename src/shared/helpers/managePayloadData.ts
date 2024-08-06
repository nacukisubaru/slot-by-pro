import { PayloadAction } from "@reduxjs/toolkit";

export const getPageFromPayload = (action: PayloadAction<{next: string}>) => {
    const urlNext = action.payload.next;
    if (urlNext) {
        const url = new URL(urlNext);
        const page = url.searchParams.get('page');
        if (page) {
            return parseInt(page);
        }

        return false;
    }
}