import { Status, useOrderInfo } from "entities/orders";
import { restoreOrderToAppointment, restoreOrderToVisit } from "entities/orders/model/ordersThunk";
import { FC } from "react";
import { Fragment } from "react/jsx-runtime";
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
	const dispatch = useAppDispatch();
	const restore = async () => {
		switch (status) {
			case 'visit_started':
				return await dispatch(restoreOrderToAppointment({ id: orderId }));
			case 'visit_ended':
				return await dispatch(restoreOrderToVisit({ id: orderId }));
			case 'canceled':
				break;
			default:
				break;
		}
	}

	const { close } = useOrderInfo();

	const handleSuccess = () => {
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

			{status === "canceled" && (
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