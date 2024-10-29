import { useBookingState } from 'widgets/booking/lib/hooks/useBookingState';
import { useBookingActions } from 'widgets/booking/lib/hooks/useBookingActions';
import { useBookingAwaitByTimer } from 'widgets/booking/lib/hooks/useBookingAwaitByTimer';
import { useBookingEvents } from 'widgets/booking/lib/hooks/useBookingEvents';

//TODO сложно поддерживать и понимать рефакторинг подключаемых хуков
//fetchDataAfterBooking где то передается как булин а здесь функция не понятно разобраться
export const useBookingEffects = (
	toProhibitClose: (isClose?: boolean) => void,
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
		showConfirm,
		successClose,
		toProhibitBooking,
		getWaitingOrdersList,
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
