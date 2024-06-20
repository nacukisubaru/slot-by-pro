import { configureStore } from "@reduxjs/toolkit";
import { timeslotsReducer } from "entities/hallmapToolbar/timeslots";
import { authReducer } from "entities/user/auth/model/authSlice";

const arrayMiddlewares: any[] = [
];

export const makeStore = () => configureStore({
    reducer: {
        authReducer,
        timeslotsReducer
    },
    middleware: getDefaultMiddleware => getDefaultMiddleware({ serializableCheck: false }).concat(arrayMiddlewares),
});

const store = makeStore();
export default store;