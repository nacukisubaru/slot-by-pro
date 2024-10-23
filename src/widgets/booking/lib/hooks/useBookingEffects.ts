import { useBookingState } from 'widgets/booking/lib/hooks/useBookingState';
import { useBookingActions } from 'widgets/booking/lib/hooks/useBookingActions';
import { useBookingAwaitByTimer } from 'widgets/booking/lib/hooks/useBookingAwaitByTimer';
import { useBookingEvents } from 'widgets/booking/lib/hooks/useBookingEvents';
import { Filters } from 'shared/lib/pagination';

export const useBookingEffects = (
	toProhibitClose: (isClose?: boolean) => void,
	fetchDataAfterBooking?: (filtersParam?: Filters) => void,
) => {
	const {
		successClose,
		showConfirm,
		isDisabledBooking,
		isNewBooking,
		disableBooking,
		enableBooking,
		isShowConfirm,
		hideConfirm,
		idempotencyKey,
		getWaitingOrdersList,
		bookingError,
		setBookingError,
		clearError,
	} = useBookingState();

	const {
		removeRestrictions,
		onSuccessBookingActions,
		onErrorBookingActions,
		toProhibitBooking,
		prohibitBookingAgain,
	} = useBookingEvents({
		toProhibitClose,
		enableBooking,
		successClose,
		setBookingError,
	});

	const {
		bookOrEdit,
		toastAwaitId,
		addToWaitingList,
		removeFromWaitingList,
		setToastAwaitId,
		saveOrderOrBook,
		saveOrderOrBooking,
		prevBookingData,
	} = useBookingActions({
		toProhibitClose,
		isNewBooking,
		prohibitBookingAgain,
		onErrorBookingActions,
		disableBooking,
		fetchDataAfterBooking,
		showConfirm,
		successClose,
		toProhibitBooking,
		idempotencyKey: idempotencyKey.current,
	});

	useBookingAwaitByTimer({
		bookOrEdit,
		removeRestrictions,
		setToastAwaitId,
		onSuccessBookingActions,
		onErrorBookingActions,
		toastAwaitId,
	});

	return {
		prevBookingData,
		isDisabledBooking,
		addToWaitingList,
		removeFromWaitingList,
		saveOrderOrBook,
		saveOrderOrBooking,
		hideConfirm,
		clearError,
		successClose,
		getWaitingOrdersList,
		isShowConfirm,
		bookingError,
	};
};
