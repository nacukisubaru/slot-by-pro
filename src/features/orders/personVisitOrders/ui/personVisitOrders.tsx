import {
	OrderGridTable,
	OrderStatus,
	OrderTime,
	OrderVisitDate,
	selectOrdersByPerson,
	selectOrdersByPersonError,
	selectOrdersByPersonLoader,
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
	const orders = useAppSelector(selectOrdersByPerson);
	const loader = useAppSelector(selectOrdersByPersonLoader);
	const [rows, setRows] = useState<GridRows[]>([]);
	const error = useAppSelector(selectOrdersByPersonError);

	useEffect(() => {
		if (orders.length) {
			const ordersMap = orders.map(order => {
				return {
					id: order.id,
					fields: [
						<OrderVisitDate
							order={order}
							includeCalendarIcon={true}
						/>,
						<OrderTime order={order} />,
						<OrderStatus order={order} />,
					],
				};
			});

			setRows([{ rows: [{ cells: ordersMap }] }]);
		}
	}, [orders]);

	return (
		<Fragment>
			{title && <Title mode="small">{title}</Title>}
			<BasicCard styles={{ padding: '8px 8px 8px 12px' }}>
				<OrderGridTable
					isLoading={loader}
					tableRows={rows}
					columnCount={3}
					error={error}
					gridSettings={{
						columnSize: 6,
					}}
					specificColumnSizes={[{ index: 1, size: 5 }]}
					gridStyles={{
						rowsHeight: '300px',
						rowsPadding: '16px',
						rowCardColor: SECONDARY_BG_COLOR,
						rowPadding: '6px 16px',
						rowMargin: '8px',
						rowCorners: '24px',
					}}
					notFoundText="Визиты не найдены"
				/>
			</BasicCard>
		</Fragment>
	);
};
