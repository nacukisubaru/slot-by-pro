import {
	OrderGridTable,
	OrderStatus,
	OrderTime,
	OrderVisitDate,
	selectOrders,
} from 'entities/orders';
import { FC, Fragment, useEffect, useState } from 'react';
import { SECONDARY_BG_COLOR } from 'shared/consts';
import { useAppSelector } from 'shared/lib/store';
import { BasicCard } from 'shared/ui/cards/basicCard';
import { GridRows } from 'shared/ui/gridTable';
import { Typography, withTypographyContainer } from 'shared/ui/typography';

const Title = withTypographyContainer(Typography);

interface PersonVisitOrdersProps {
	title?: string;
}

export const PersonVisitOrders: FC<PersonVisitOrdersProps> = ({ title }) => {
	const orders = useAppSelector(selectOrders);
	const [rows, setRows] = useState<GridRows[]>([]);

	useEffect(() => {
		const ordersMap = orders.map(order => {
			return {
				id: order.id,
				fields: [
					<OrderVisitDate order={order} includeCalendarIcon={true} />,
					<OrderTime order={order} />,
					<OrderStatus order={order} />,
				],
			};
		});

		setRows([{ rows: [{ cells: ordersMap }] }]);
	}, [orders]);

	return (
		<Fragment>
			{title && <Title mode="small">{title}</Title>}
			<BasicCard styles={{ padding: '10px 16px' }}>
				<OrderGridTable
					isLoading={false}
					tableRows={rows}
					columnCount={2}
					error={undefined}
					gridSettings={{
						columnSize: 4,
						trackSize: 3,
					}}
					specificColumnSizes={[
						{ index: 3, size: 3 }
					]}
					gridStyles={{
						rowsHeight: '300px',
						rowCardColor: SECONDARY_BG_COLOR,
						rowPadding: '5px',
					}}
				/>
			</BasicCard>
		</Fragment>
	);
};
