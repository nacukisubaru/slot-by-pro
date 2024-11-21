import { useOrderTables } from 'entities/orders';
import { Order } from 'entities/orders/model/types';
import { FC } from 'react';
import { Flex } from 'shared/ui/flex';
import { RecourceButton } from '../../buttons/resourceButton';
import { RecourcesContainer } from './styles';

export const OrderResources: FC<{
	order: Order;
	row?: boolean;
}> = ({ order, row }) => {
	const {
		isOverflowTables,
		overflowTablesCount,
		showAllTables,
		showTables,
		isShowAllTables
	} = useOrderTables(order);


	if (row) {
		return (
			<Flex $gap="4px" $wrap={isShowAllTables ? 'wrap' : 'nowrap'}>
				{showTables?.map(table => (
					<RecourceButton key={table} order={order}>
						{table}
					</RecourceButton>
				))}
				{isOverflowTables && (
					<RecourceButton onClick={showAllTables}>
						+{overflowTablesCount}
					</RecourceButton>
				)}
			</Flex>
		)
	}

	return (
		<RecourcesContainer>
			{showTables?.map(table => (
				<RecourceButton key={table} order={order}>
					{table}
				</RecourceButton>
			))}
			{isOverflowTables && (
				<RecourceButton onClick={showAllTables}>
					+{overflowTablesCount}
				</RecourceButton>
			)}
		</RecourcesContainer>
	);
};
