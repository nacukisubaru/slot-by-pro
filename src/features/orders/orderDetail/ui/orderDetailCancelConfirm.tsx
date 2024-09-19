import { ButtonText } from 'shared/ui/buttons/buttonText';
import { isRejectedWithValue } from '@reduxjs/toolkit';
import { withAsyncActionFeedback } from 'shared/ui/asyncAction';
import { FC } from 'react';
import { CustomError } from 'shared/api';
import { useModal } from 'shared/lib/modal';
import { Confirm } from 'shared/ui/confirm';
import { ButtonContained } from 'shared/ui/buttons/buttonContained';

const ActionButtonTextWithFeedback = withAsyncActionFeedback(ButtonContained);

interface OrderDetailCancelConfirmProps {
	cancelBook: () => Promise<CustomError | undefined> | void;
}

export const OrderDetailCancelConfirm: FC<OrderDetailCancelConfirmProps> = ({
	cancelBook,
}) => {
	const { openModal, closeModal } = useModal();
	const confirmCancel = async () => {
		const res = await cancelBook();
		if (!isRejectedWithValue(res)) {
			closeModal();
		}
	};

	return (
		<>
			<Confirm
				title={'Вы действительно хотите отменить бронирование?'}
				confirmButton={
					<ActionButtonTextWithFeedback onClick={confirmCancel}>
						Да
					</ActionButtonTextWithFeedback>
				}
			/>
			<ButtonText color="danger" isFullWidth={true} onClick={openModal}>
				Отменить бронь
			</ButtonText>
		</>
	);
};
