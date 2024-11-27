import { useCallback, useEffect } from 'react';
import { CustomError } from 'shared/api';
import { isRejectedWithValue, PayloadAction } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { showError } from 'shared/lib/asyncActionFeedback';
import { PostOrderResponce } from 'entities/orders/model/types';

interface UseBookingAwaitByTimerParams {
	bookOrEdit: () => Promise<
		PayloadAction<PostOrderResponce | CustomError | undefined>
	>;
	removeRestrictions: () => void;
	setToastAwaitId: (id: number) => void;
	onSuccessBookingActions: () => void;
	onErrorBookingActions: (errors: string) => void;
	toastAwaitId: number | string;
	idempotencyKeyRef: React.MutableRefObject<`${string}-${string}-${string}-${string}-${string}`>
}

export const useBookingAwaitByTimer = ({
	bookOrEdit,
	removeRestrictions,
	setToastAwaitId,
	onSuccessBookingActions,
	onErrorBookingActions,
	toastAwaitId,
	idempotencyKeyRef
}: UseBookingAwaitByTimerParams) => {
	const handleBookingStatusCheck = useCallback(
		async (intervalId: NodeJS.Timeout) => {
			const result = await bookOrEdit();

			if (isRejectedWithValue(result)) {
				showError(result.payload as CustomError);
				removeRestrictions();
				return;
			}

			const response = result.payload as PostOrderResponce;
			const responseStatus = response?.status;
			if (responseStatus) {
				toast.dismiss(toastAwaitId);
				clearInterval(intervalId);
				setToastAwaitId(0);

				if (responseStatus === 1) {
					onSuccessBookingActions();
				} else if (responseStatus === 99) {
					idempotencyKeyRef.current = crypto.randomUUID();
					onErrorBookingActions(response?.errors);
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
			idempotencyKeyRef
		],
	);

	useEffect(() => {
		if (toastAwaitId) {
			const intervalId = setInterval(async () => {
				await handleBookingStatusCheck(intervalId);
			}, 1000);

			return () => clearInterval(intervalId);
		}
	}, [toastAwaitId, handleBookingStatusCheck]);
};
