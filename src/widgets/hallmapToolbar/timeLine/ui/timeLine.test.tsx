import { screen, render, fireEvent  } from "@testing-library/react"

import { it, expect, describe } from 'vitest'
import { formatDateToDayMonthAndWeek, formatWithLocale } from "shared/lib/datepicker/dateHelper";
import { addDays } from "date-fns";
import { TimeLine } from "./timeLine";
import { configureStore } from "@reduxjs/toolkit";
import { authReducer } from "entities/user/auth";
import { timeslotsReducer } from "entities/toolbar/timeslots";
import { Provider } from "react-redux"

const makeStore = () => configureStore({
    reducer: {
        authReducer,
        timeslotsReducer
    }
});
const store = makeStore();


