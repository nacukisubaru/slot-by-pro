import { Order } from 'entities/orders/model/types';
import { FC } from 'react';
import { OrderPersonInfo } from '../PersonInfo/OrderPersonInfo';
import { OrderTags } from './OrderTags';
import { OrderInfoContent } from './styles';
import { OrderTimeInfo } from './OrderTimeInfo';
import { OrderResourcesInfo } from './OrderResourcesInfo';
import { OrderNotesInfo } from './OrderNotesInfo';
import { OrderTitleInfo } from './OrderTitleInfo';
import { WithPreloaderHOC } from 'shared/ui/spinner';

interface OrderInfoProps extends WithPreloaderHOC {
	order: Order | null;
	includeContactInfo?: boolean;
	title?: string;
}

export const OrderInfo: FC<OrderInfoProps> = ({
	order,
	includeContactInfo = true,
	title = 'Детали бронирования',
}) => {
	return (
		<OrderInfoContent>
			<OrderTitleInfo order={order} title={title} />
			<OrderTimeInfo order={order} />
			<OrderResourcesInfo appointment={order?.appointment} />
			<OrderNotesInfo order={order} />
			<OrderTags tags={order?.tags} forOrder={true} />

			{order?.person && includeContactInfo && (
				<div>
					<OrderPersonInfo person={order?.person} />
				</div>
			)}
		</OrderInfoContent>
	);
};
