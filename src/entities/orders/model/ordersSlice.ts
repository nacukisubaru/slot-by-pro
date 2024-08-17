import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { getOrder, getOrdersByDatesRange, getOrdersByDateTime, getOrdersByVisit, getOrdersDelayed } from "./ordersThunk";
import { Order, OrdersResponce, OrdersState } from "./types";
import { groupOrdersByDate } from "../helpers/manage/manageOrderState";

const initialState: OrdersState = {
    orders: [],
    ordersGroups: [],
    orderDetail: null,
    ordersDelayed: [],
    ordersByVisit: [],
    orderBookingData: {
        dt_start: "",
        duration: 0,
        participants_count: 0,
        notes: "",
        person: {
            tags: [],
            name: "",
            phone: "",
            notes: ""
        },
        resources: [],
        tags: []
    },
    quantityOrdersByStatus: 0,
    quantityDelayedOrders: 0,
    selectedOrderId: 0,
    loading: true,
    loadingOrderGroups: true,
    loadingDetail: true,
    error: null,
};

export const ordersSlice = createSlice({
    name: 'orders',
    initialState,
    reducers: {
        updateBookingDate: (state, action: PayloadAction<{date: string}>) => {
            state.orderBookingData.dt_start = action.payload.date;
        },
        updateBookingDuration: (state, action: PayloadAction<{duration: number}>) => {
            state.orderBookingData.duration = action.payload.duration;
        },
        updateBookingParticipants: (state, action: PayloadAction<{participants: number}>) => {
            state.orderBookingData.participants_count = action.payload.participants;
        },
        updateBookingTags: (state, action: PayloadAction<{ tags: string[] }>) => {
            state.orderBookingData.tags = action.payload.tags;
        },
        updateBookingNotes: (state, action: PayloadAction<{ notes: string }>) => {
            state.orderBookingData.notes = action.payload.notes;
        },
        updateBookingResources: (state, action: PayloadAction<{ resources: number[] }>) => {
            state.orderBookingData.resources = action.payload.resources;
        },
        updateBookingId: (state, action: PayloadAction<{ id: number }>) => {
            state.orderBookingData.id = action.payload.id;
        },
        

        updateBookingPersonName: (state, action: PayloadAction<{ name: string }>) => {
            state.orderBookingData.person.name = action.payload.name;
        },
        updateBookingPersonPhone: (state, action: PayloadAction<{ phone: string }>) => {
            state.orderBookingData.person.phone = action.payload.phone;
        },
        updateBookingPersonNotes: (state, action: PayloadAction<{ notes: string }>) => {
            state.orderBookingData.person.notes = action.payload.notes;
        },
        updateBookingPersonTags: (state, action: PayloadAction<{ tags: string[] }>) => {
            state.orderBookingData.person.tags = action.payload.tags;
        },
        updateBookingPersonId: (state, action: PayloadAction<{ id: number }>) => {
            state.orderBookingData.person.id = action.payload.id;
        },

        resetOrderDetail: (state) => {
            state.orderDetail = null;
        },
        resetBookingData: (state) => {
            state.orderBookingData = {
                dt_start: "",
                duration: 0,
                participants_count: 0,
                notes: "",
                person: {
                    tags: [],
                    name: "",
                    phone: "",
                    notes: ""
                },
                resources: [],
                tags: []
            }
        },
        resetBookingPerson: (state) => {
            state.orderBookingData.person = {
                tags: [],
                name: "",
                phone: "",
                notes: ""
            };
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getOrdersByDateTime.pending, (state) => {
                state.loading = true;
                state.orders = [];
            })
            .addCase(getOrdersByDateTime.fulfilled, (state, action: PayloadAction<OrdersResponce>) => {
                state.loading = false;
                state.orders = action.payload.results;
                state.quantityOrdersByStatus = state.orders.length;
            })
            .addCase(getOrdersByDateTime.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })


            .addCase(getOrdersByDatesRange.pending, (state) => {
                state.loading = true;
                state.orders = [];
            })
            .addCase(getOrdersByDatesRange.fulfilled, (state, action) => {
                state.loadingOrderGroups = false;
                const groupedOrders = groupOrdersByDate(action.payload.results, state);
                
                const page = action.meta.arg.page;
                if (page && page > 1) {
                    state.ordersGroups = state.ordersGroups.concat(groupedOrders);
                } else {
                    state.ordersGroups = groupedOrders;
                }
            })
            .addCase(getOrdersByDatesRange.rejected, (state, action) => {
                state.loadingOrderGroups = false;
                state.error = action.payload;
            })

            .addCase(getOrdersByVisit.pending, (state) => {
                state.loading = true;
                state.orders = [];
            })
            .addCase(getOrdersByVisit.fulfilled, (state, action: PayloadAction<OrdersResponce>) => {
                state.loading = false;
                state.ordersByVisit = action.payload.results;
                state.orders = action.payload.results;
            })
            .addCase(getOrdersByVisit.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            .addCase(getOrdersDelayed.pending, (state) => {
                state.loading = true;
                state.ordersDelayed = [];
            })
            .addCase(getOrdersDelayed.fulfilled, (state, action: PayloadAction<Order[]>) => {
                state.loading = false;
                state.ordersDelayed = action.payload;
                state.quantityDelayedOrders = state.ordersDelayed.length;
            })
            .addCase(getOrdersDelayed.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            .addCase(getOrder.pending, (state, action) => {
                state.loadingDetail = true;
                state.orderDetail = null;
                state.selectedOrderId = action.meta.arg.id;
            })
            .addCase(getOrder.fulfilled, (state, action: PayloadAction<Order>) => {
                state.loadingDetail = false;
                state.orderDetail = action.payload;
            })
            .addCase(getOrder.rejected, (state, action) => {
                state.loadingDetail = false;
                state.error = action.payload;
            })
    },
});

export const ordersReducer = ordersSlice.reducer;
export const {
    updateBookingDate, updateBookingDuration, updateBookingParticipants,
    updateBookingPersonName, updateBookingPersonPhone, 
    updateBookingPersonNotes, updateBookingPersonTags,
    updateBookingTags, updateBookingNotes, resetOrderDetail,
    updateBookingResources, updateBookingPersonId, updateBookingId, resetBookingData,
    resetBookingPerson
} = ordersSlice.actions;