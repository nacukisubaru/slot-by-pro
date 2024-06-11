import { configureStore } from "@reduxjs/toolkit";

const arrayMiddlewares: any[] = [
];

export const makeStore = () => configureStore({
    reducer: {
    },

    middleware: getDefaultMiddleware => getDefaultMiddleware({ serializableCheck: false }).concat(arrayMiddlewares),
});


export const store = makeStore();
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch;