import { getOrdersByVisit, Status, toWaitingList, useOrderInfo } from "entities/orders";
import { restoreOrderToAppointment, restoreOrderToVisit } from "entities/orders";
import { FC } from "react";
import { Fragment } from "react/jsx-runtime";
import { usePaginationFilter } from "shared/lib/pagination";
import { useAppDispatch } from "shared/lib/store";
import { withAsyncActionFeedback } from "shared/ui/asyncAction";
import { ButtonContained } from "shared/ui/buttons/buttonContained";
import { ButtonOutlined } from "shared/ui/buttons/buttonOutlined";

const ActionButtonOutlinedWithFeedback = withAsyncActionFeedback(ButtonOutlined);
const ActionButtonContainedWithFeedback = withAsyncActionFeedback(ButtonContained);

interface OrderRestoreButtonsProps {
	status: Status,
	orderId: number;
}
export const OrderRestoreButtons: FC<OrderRestoreButtonsProps> = ({
	status,
	orderId
}) => {
	const filter = usePaginationFilter();
	const dispatch = useAppDispatch();
	const restore = async () => {
		switch (status) {
			case 'visit_started':
				return await dispatch(restoreOrderToAppointment({ id: orderId }));
			case 'visit_ended':
				return await dispatch(restoreOrderToVisit({ id: orderId }));
			case 'cancelled':
				return await dispatch(toWaitingList({id: orderId}));
			default:
				break;
		}
	}

	const { close } = useOrderInfo();

	const handleSuccess = async () => {
		if (filter) {
			await filter.fetchDataWithDispatch();
		} else if (status === "visit_started") {
			await dispatch(getOrdersByVisit({}));
		}
		close();
	}

	return (
		<Fragment>
			{(status === "visit_started" || status === "visit_ended") && (
				<ActionButtonOutlinedWithFeedback
					isFullWidth={true}
					onClick={restore}
					successToastLabel={status === "visit_ended" ? 'Визит успешно востановлен' : 'Вернули заказ в бронирование'}
					onSuccess={handleSuccess}
					children={status === "visit_ended" ? 'Востановить визит' : 'Вернуть в бронирование'}
				/>
			)
			}

			{status === "cancelled" && (
				<ActionButtonContainedWithFeedback
					isFullWidth={true}
					onClick={restore}
					successToastLabel={'Бронирвоание востановлено'}
					onSuccess={handleSuccess}
				>Востановить бронирование</ActionButtonContainedWithFeedback>
			)}
		</Fragment>
	);
}