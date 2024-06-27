import { configureStore } from "@reduxjs/toolkit";
import { hallmapReducer } from "entities/hallmap/model/hallmapSlice";
import { timeslotsReducer } from "entities/hallmapToolbar/timeslots";
import { authReducer } from "entities/user/auth/model/authSlice";

const loggerMiddleware = (store: { getState: () => any; }) => (next: (arg0: any) => any) => (action: any) => {
    console.log('Текущее состояние:', store.getState());
    console.log('Выполняемое действие:', action);
    const result = next(action);
    console.log('Новое состояние:', store.getState());
    return result;
  };

const arrayMiddlewares: any[] = [
];

if (import.meta.env.VITE_LOGS_REDUX_ENABLE) {
    arrayMiddlewares.push(loggerMiddleware);
}

export const makeStore = () => configureStore({
    reducer: {
        authReducer,
        timeslotsReducer,
        hallmapReducer
    },
    middleware: getDefaultMiddleware => getDefaultMiddleware({ serializableCheck: false }).concat(arrayMiddlewares),
});

const store = makeStore();
export default store;