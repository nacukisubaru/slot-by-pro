import { FC, Fragment, useEffect, useState } from 'react';
import {
	getOrdersByVisit,
	Order,
	toEndVisitOrder,
	toStartVisitForOrder,
	useOrderInfo,
} from 'entities/orders';
import { useModal } from 'shared/lib/modal';
import { PayloadAction } from '@reduxjs/toolkit';
import { withAsyncActionFeedback } from 'shared/ui/asyncAction';
import { ButtonContained } from 'shared/ui/buttons/buttonContained';
import { useAppDispatch } from 'shared/lib/store';

interface OrderDetailMainButtonProps {
	goToBookingBtn?: boolean;
	order: Order;
}

const ActionButtonContainedWithFeedback =
	withAsyncActionFeedback(ButtonContained);

export const OrderDetailMainButton: FC<OrderDetailMainButtonProps> = ({
	goToBookingBtn,
	order,
}) => {
	const { openModal } = useModal();
	const [nameButton, setNameButton] = useState('');
	const { selectedId, close } = useOrderInfo();
	const dispatch = useAppDispatch();

	useEffect(() => {
		if (order?.status === 'visit_started') {
			setNameButton('Гости ушли');
		} else {
			setNameButton('Гости пришли');
		}

		if (goToBookingBtn) {
			setNameButton('Перейти в бронирование');
		}
	}, [order, goToBookingBtn]);

	const handleSuccess = () => {
		if (order?.status === 'visit_started') {
			dispatch(getOrdersByVisit({}));
		}

		close();
	};

	const accomodateGuest = async () => {
		if (selectedId) {
			return await dispatch(toStartVisitForOrder({ id: selectedId }));
		}
	};

	const seeOffGuest = async () => {
		if (selectedId) {
			return await dispatch(toEndVisitOrder({ id: selectedId }));
		}
	};

	const handleActionButton =
		async (): Promise<PayloadAction<unknown> | void> => {
			let actionResult;

			if (order?.status === 'visit_started') {
				actionResult = await seeOffGuest();
			} else {
				actionResult = await accomodateGuest();
			}

			return actionResult;
		};

	return (
		<Fragment>
			{goToBookingBtn ? (
				<ButtonContained
					isFullWidth={true}
					onClick={openModal}
					children={nameButton}
				/>
			) :  (order.status === "visit_started" || order.status === "appointed") && (
				<ActionButtonContainedWithFeedback
					isFullWidth={true}
					onClick={handleActionButton}
					onSuccess={handleSuccess}
					children={nameButton}
				/>
			)}
		</Fragment>
	);
};
