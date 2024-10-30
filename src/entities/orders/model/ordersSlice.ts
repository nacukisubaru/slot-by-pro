import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
	getOrder,
	getOrdersByFilter,
	getOrdersByDateTime,
	getOrdersByVisit,
	getOrdersDelayed,
	getWaitingOrders,
	getOrdersByPerson,
	getOrderVisit,
	getOrdersByTable,
} from './ordersThunk';
import {
	Order,
	OrderBookingData,
	OrdersResponce,
	OrdersState,
	TFieldsForUpdateOrder,
} from './types';
import { groupOrdersByDate, groupOrdersByDay } from 'entities/orders';
import { CustomError } from 'shared/api';
import { PersonFields } from 'entities/person';
import { formatWithLocale } from 'shared/lib/datepicker';
import { formatTime } from 'shared/lib/time';

const initialState: OrdersState = {
	orders: [],
	waitingOrders: [],
	ordersGroups: [],
	ordersByTable: [],
	orderDetail: null,
	orderVisit: null,
	ordersDelayed: [],
	ordersByVisit: [],
	ordersByPerson: [],
	orderBookingData: {
		dt_start: '',
		duration: 0,
		participants_count: 0,
		notes: '',
		person: {
			tags: [],
			name: '',
			phone: '',
			notes: '',
			visits: 0,
			cancelled: 0,
			dt_last_visit: '',
		},
		resources: [],
		tags: [],
		bypass: false,
	},
	orderEditData: {
		id: 0,
		notes: '',
		person: {
			tags: [],
			name: '',
			phone: '',
			notes: '',
			visits: 0,
			cancelled: 0,
			dt_last_visit: '',
		},
		tags: [],
	},
	quantityOrdersByStatus: 0,
	quantityDelayedOrders: 0,
	quantityTableOrders: 0,
	selectedOrderId: 0,
	loadedTable: null,
	loading: true,
	loadingOrderGroups: true,
	loadingDetail: true,
	loadingWaitingOrders: true,
	loadingOrderVisit: true,
	loadingOrderDelayed: true,
	loadingOrdersByPerson: true,
	error: null,
	errorOrdersByPerson: null,
	bookingThreadMod: false,
};

export const ordersSlice = createSlice({
	name: 'orders',
	initialState,
	reducers: {
		updateBookingDate: (state, action: PayloadAction<{ date: string }>) => {
			state.orderBookingData.dt_start = action.payload.date;
		},
		updateBookingDuration: (
			state,
			action: PayloadAction<{ duration: number }>,
		) => {
			state.orderBookingData.duration = action.payload.duration;
		},
		updateBookingParticipants: (
			state,
			action: PayloadAction<{ participants: number }>,
		) => {
			state.orderBookingData.participants_count =
				action.payload.participants;
		},
		updateBookingTags: (
			state,
			action: PayloadAction<{ tags: string[] }>,
		) => {
			state.orderBookingData.tags = action.payload.tags;
			state.orderEditData.tags = action.payload.tags;
		},
		updateBookingNotes: (
			state,
			action: PayloadAction<{ notes: string }>,
		) => {
			state.orderBookingData.notes = action.payload.notes;
			state.orderEditData.notes = action.payload.notes;
		},
		updateBookingResources: (
			state,
			action: PayloadAction<{ resources: number[] }>,
		) => {
			state.orderBookingData.resources = action.payload.resources;
		},
		updateBookingId: (state, action: PayloadAction<{ id: number }>) => {
			state.orderBookingData.id = action.payload.id;
			state.orderEditData.id = action.payload.id;
		},

		updateBookingPersonName: (
			state,
			action: PayloadAction<{ name: string }>,
		) => {
			state.orderBookingData.person.name = action.payload.name;
			state.orderEditData.person.name = action.payload.name;
		},
		updateBookingPersonPhone: (
			state,
			action: PayloadAction<{ phone: string }>,
		) => {
			state.orderBookingData.person.phone = action.payload.phone;
			state.orderEditData.person.phone = action.payload.phone;
		},
		updateBookingPersonNotes: (
			state,
			action: PayloadAction<{ notes: string }>,
		) => {
			state.orderBookingData.person.notes = action.payload.notes;
			state.orderEditData.person.notes = action.payload.notes;
		},
		updateBookingPersonTags: (
			state,
			action: PayloadAction<{ tags: string[] }>,
		) => {
			state.orderBookingData.person.tags = action.payload.tags;
			state.orderEditData.person.tags = action.payload.tags;
		},
		updateBookingPersonId: (
			state,
			action: PayloadAction<{ id: number }>,
		) => {
			state.orderBookingData.person.id = action.payload.id;
			state.orderEditData.person.id = action.payload.id;
		},

		updateByPass: (state, action: PayloadAction<{ isByPass: boolean }>) => {
			state.orderBookingData.bypass = action.payload.isByPass;
		},

		resetOrderDetail: state => {
			state.orderDetail = null;
		},
		updateOrderDetail: (state, action: PayloadAction<Order>) => {
			state.orderDetail = action.payload;
		},
		resetBookingData: state => {
			state.orderBookingData = {
				dt_start: '',
				duration: 0,
				participants_count: 0,
				notes: '',
				person: {
					tags: [],
					name: '',
					phone: '',
					notes: '',
					visits: 0,
					cancelled: 0,
					dt_last_visit: '',
				},
				resources: [],
				tags: [],
				bypass: false,
			};
		},
		resetBookingPerson: state => {
			state.orderBookingData.person = {
				tags: [],
				name: '',
				phone: '',
				notes: '',
				visits: 0,
				cancelled: 0,
				dt_last_visit: '',
			};
		},
		deselectOrderId: state => {
			state.selectedOrderId = 0;
		},
		resetOrderVisit: state => {
			state.orderVisit = null;
		},
		setLoadedTable: (
			state,
			action: PayloadAction<{ tableName: string }>,
		) => {
			state.loadedTable = action.payload.tableName;
		},
		clearLoadedTable: state => {
			state.ordersByTable = [];
			state.loadedTable = null;
		},
		setBookingThreadMod: (
			state,
			action: PayloadAction<{ isWork: boolean }>,
		) => {
			state.bookingThreadMod = action.payload.isWork;
		},
		updateOrderGroupItem: (
			state,
			action: PayloadAction<{
				id: number;
				updates: TFieldsForUpdateOrder;
			}>,
		) => {
			const { id, updates } = action.payload;
			state.ordersGroups.map(orderGroup => {
				const date = formatWithLocale(
					new Date(updates.dt_start),
					'dd MMMM yyyy',
				);
				const formattedTime = formatTime({ time: updates.dt_start });
				if (date === orderGroup.date && formattedTime) {
					const order = orderGroup.orders.find(
						order => order.time === formattedTime.time,
					);
					const findedOrder = order?.ordersList.find(
						order => order.id === id,
					);
					if (findedOrder) {
						Object.entries(updates).map(([key, value]) => {
							findedOrder[key] = value;
						});
					}
				}
			});
		},
		updateWaitingOrderItem: (
			state,
			action: PayloadAction<{
				id: number;
				updates: OrderBookingData;
			}>,
		) => {
			const { id, updates } = action.payload;
			const order = state.waitingOrders.find(order => order.id === id);
			if (order) {
				Object.entries(updates).map(([key, value]) => {
					order[key] = value;
				});
			}
		},
		updatePersonDataInWaitingOrderItem: (
			state,
			action: PayloadAction<{
				id: number;
				updates: PersonFields;
			}>,
		) => {
			const { id, updates } = action.payload;
			const order = state.waitingOrders.find(order => order.id === id);
			if (order) {
				const person = { ...order?.person, ...updates };
				if (order.person) {
					order['person'] = person;
				}
			}
		},
	},
	extraReducers: builder => {
		builder
			.addCase(getOrdersByDateTime.pending, state => {
				state.loading = true;
				state.orders = [];
				state.loadedTable = null;
				state.ordersByTable = [];
			})
			.addCase(
				getOrdersByDateTime.fulfilled,
				(state, action: PayloadAction<OrdersResponce>) => {
					state.loading = false;
					state.orders = action.payload.results;
					state.quantityOrdersByStatus = state.orders.length;
					state.error = null;
				},
			)
			.addCase(getOrdersByDateTime.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload as CustomError;
			})

			.addCase(getOrdersByFilter.pending, state => {
				state.loading = true;
				state.loadingOrderGroups = true;
			})
			.addCase(getOrdersByFilter.fulfilled, (state, action) => {
				state.loadingOrderGroups = false;
				const results = action.payload.results;

				if (!results.length) {
					state.ordersGroups = [];
				}

				const groupedOrders = groupOrdersByDate(results, state);

				const page = action.meta.arg.page;
				if (page && page > 1) {
					state.ordersGroups =
						state.ordersGroups.concat(groupedOrders);
				} else if (groupedOrders.length) {
					state.ordersGroups = groupedOrders;
				}

				state.error = null;
			})

			.addCase(getOrdersByFilter.rejected, (state, action) => {
				state.loadingOrderGroups = false;
				state.error = action.payload as CustomError;
			})

			.addCase(getOrdersByTable.pending, state => {
				state.loading = true;
				state.ordersByTable = [];
				state.loadedTable = null;
			})
			.addCase(getOrdersByTable.fulfilled, (state, action) => {
				state.loading = false;
				const results = action.payload.results;

				if (!results.length) {
					state.ordersByTable = [];
				}

				state.quantityTableOrders = results.length;

				const groupedOrders = groupOrdersByDay(results);

				state.ordersByTable = groupedOrders;

				state.error = null;
			})

			.addCase(getOrdersByTable.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload as CustomError;
			})

			.addCase(getWaitingOrders.pending, state => {
				state.loadingWaitingOrders = true;
				state.waitingOrders = [];
			})
			.addCase(getWaitingOrders.fulfilled, (state, action) => {
				state.loadingWaitingOrders = false;
				const results = action.payload.results;

				if (!results.length) {
					state.waitingOrders = [];
				}

				const page = action.meta.arg.page;
				if (page && page > 1) {
					state.waitingOrders = state.waitingOrders.concat(results);
				} else if (results.length) {
					state.waitingOrders = results;
				}

				state.error = null;
			})

			.addCase(getWaitingOrders.rejected, (state, action) => {
				state.loadingWaitingOrders = false;
				state.error = action.payload as CustomError;
			})

			.addCase(getOrdersByVisit.pending, state => {
				state.loading = true;
				state.orders = [];
				state.loadedTable = null;
				state.ordersByTable = [];
			})
			.addCase(
				getOrdersByVisit.fulfilled,
				(state, action: PayloadAction<OrdersResponce>) => {
					state.loading = false;
					state.ordersByVisit = action.payload.results;
					state.error = null;
				},
			)
			.addCase(getOrdersByVisit.rejected, (state, action) => {
				state.loading = false;
				if (action.payload) {
					state.error = action.payload;
				}
			})

			.addCase(getOrdersDelayed.pending, state => {
				state.loadingOrderDelayed = true;
				state.ordersDelayed = [];
			})
			.addCase(
				getOrdersDelayed.fulfilled,
				(state, action: PayloadAction<Order[]>) => {
					state.loadingOrderDelayed = false;
					state.ordersDelayed = action.payload;
					state.quantityDelayedOrders = state.ordersDelayed.length;
					state.error = null;
				},
			)
			.addCase(
				getOrdersDelayed.rejected,
				(state, action: PayloadAction<CustomError | undefined>) => {
					state.loadingOrderDelayed = false;
					if (action.payload) {
						state.error = action.payload;
					}
				},
			)

			.addCase(getOrder.pending, (state, action) => {
				state.loadingDetail = true;
				//state.orderDetail = null;
				state.selectedOrderId = action.meta.arg.id;
			})
			.addCase(
				getOrder.fulfilled,
				(state, action: PayloadAction<Order>) => {
					state.loadingDetail = false;
					state.orderDetail = action.payload;
					state.error = null;
				},
			)
			.addCase(
				getOrder.rejected,
				(state, action: PayloadAction<CustomError | undefined>) => {
					state.loadingDetail = false;
					if (action.payload) {
						state.error = action.payload;
					}
				},
			)

			.addCase(getOrderVisit.pending, state => {
				state.loadingOrderVisit = true;
				state.orderVisit = null;
			})
			.addCase(
				getOrderVisit.fulfilled,
				(state, action: PayloadAction<Order>) => {
					state.loadingOrderVisit = false;
					state.orderVisit = action.payload;
					state.error = null;
				},
			)
			.addCase(
				getOrderVisit.rejected,
				(state, action: PayloadAction<CustomError | undefined>) => {
					state.loadingOrderVisit = false;
					if (action.payload) {
						state.error = action.payload;
					}
				},
			)

			.addCase(getOrdersByPerson.pending, state => {
				state.ordersByPerson = [];
				state.loadingOrdersByPerson = true;
			})
			.addCase(getOrdersByPerson.fulfilled, (state, action) => {
				const results = action.payload.results;
				state.ordersByPerson = results;
				state.errorOrdersByPerson = null;
				state.loadingOrdersByPerson = false;
			})

			.addCase(
				getOrdersByPerson.rejected,
				(state, action: PayloadAction<CustomError | undefined>) => {
					if (action.payload) {
						state.errorOrdersByPerson = action.payload;
					}
					state.loadingOrdersByPerson = false;
				},
			);
	},
});

export const ordersReducer = ordersSlice.reducer;
export const {
	updateBookingDate,
	updateBookingDuration,
	updateBookingParticipants,
	updateBookingPersonName,
	updateBookingPersonPhone,
	updateBookingPersonNotes,
	updateBookingPersonTags,
	updateBookingTags,
	updateBookingNotes,
	resetOrderDetail,
	updateOrderDetail,
	updateBookingResources,
	updateBookingPersonId,
	updateBookingId,
	resetBookingData,
	resetBookingPerson,
	deselectOrderId,
	updateByPass,
	resetOrderVisit,
	clearLoadedTable,
	setLoadedTable,
	setBookingThreadMod,
	updateOrderGroupItem,
	updateWaitingOrderItem,
	updatePersonDataInWaitingOrderItem,
} = ordersSlice.actions;
