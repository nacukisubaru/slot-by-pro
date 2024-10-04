import { useCallback, useEffect } from 'react';
import { CustomError } from 'shared/api';
import { isRejectedWithValue } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { showError } from 'shared/lib/asyncActionFeedback';

interface UseBookingAwaitByTimerParams {
	toProhibitClose: (isClose?: boolean) => void;
	bookOrEdit: () => void;
	removeRestrictions: () => void;
	setToastAwaitId: (id: number) => void;
	onSuccessBookingActions: () => void;
	onErrorBookingActions: (errors: string) => void;
	toastAwaitId: number;
}

export const useBookingAwaitByTimer = ({
	bookOrEdit,
	removeRestrictions,
	setToastAwaitId,
	onSuccessBookingActions,
	onErrorBookingActions,
	toastAwaitId,
}: UseBookingAwaitByTimerParams) => {
	const handleBookingStatusCheck = useCallback(
		async (intervalId: NodeJS.Timeout) => {
			const result = await bookOrEdit();

			if (isRejectedWithValue(result)) {
				showError(result.payload as CustomError);
				removeRestrictions();
				return;
			}

			const responseStatus = result.payload?.status;
			if (responseStatus) {
				toast.dismiss(toastAwaitId);
				clearInterval(intervalId);
				setToastAwaitId(0);

				if (responseStatus === 1) {
					onSuccessBookingActions();
				} else if (responseStatus === 99) {
					onErrorBookingActions(result.payload?.errors);
				}
			}
		},
		[
			toastAwaitId,
			bookOrEdit,
			removeRestrictions,
			onSuccessBookingActions,
			onErrorBookingActions,
			setToastAwaitId,
		],
	);

	useEffect(() => {
		if (toastAwaitId) {
			const intervalId = setInterval(async () => {
				await handleBookingStatusCheck(intervalId);
			}, 5000);

			return () => clearInterval(intervalId);
		}
	}, [toastAwaitId, handleBookingStatusCheck]);
};
