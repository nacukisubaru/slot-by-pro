import { ButtonText } from 'shared/ui/buttons/buttonText';
import { PayloadAction } from '@reduxjs/toolkit';
import { FC, useEffect } from 'react';

import { useModal } from 'shared/lib/modal';
import { Confirm } from 'shared/ui/confirm';
import { ButtonContained } from 'shared/ui/buttons/buttonContained';

interface OrderDetailCloseConfirmProps {
	save: () => Promise<PayloadAction<unknown> | void>;
	close?: () => void;
	back: () => void;
	orderId?: number;
	applicationMod?: boolean;
}

export const OrderDetailCloseConfirm: FC<OrderDetailCloseConfirmProps> = ({
	save,
	close,
	back,
	orderId,
	applicationMod,
}) => {
	const { closeModal, openModal } = useModal();

	const title = applicationMod
		? `У заявки ${orderId} есть несохраненные изменения!`
		: `Все изменения заявки ${orderId} буду потеряны. Вы уверены, что хотите выйти из бронирования?`;

	const handleCloseOrder = async () => {
		close?.();
		closeModal();
	};

	const handleCloseModal = async () => {
		back?.();
		closeModal();
	};

	useEffect(() => {
		openModal();
	}, []);

	return (
		<>
			<Confirm
				title={title}
				confirmButton={
					applicationMod ? (
						<>
							<ButtonContained
								color="default"
								isFullWidth={true}
								onClick={save}
							>
								Сохранить и закрыть
							</ButtonContained>
							<ButtonText
								color="danger"
								isFullWidth
								onClick={handleCloseOrder}
							>
								Закрыть без сохранения
							</ButtonText>
						</>
					) : (
						<>
							<ButtonText
								color="danger"
								isFullWidth
								onClick={handleCloseOrder}
							>
								Да
							</ButtonText>
						</>
					)
				}
				cancelButtonLabel={
					applicationMod ? 'Вернуться к редактированию' : 'Нет'
				}
				onClose={handleCloseModal}
			/>
		</>
	);
};
