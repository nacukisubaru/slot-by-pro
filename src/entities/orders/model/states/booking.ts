import { OrdersState } from "../types";

export const bookingStates: Partial<OrdersState> = {
	orderBookingData: {
		dt_start: '',
		duration: 0,
		participants_count: 0,
		notes: '',
		prepayment_amount: '',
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
	bookingThreadMod: false,
	bookingApplicationMod: false,
};