import { deselectOrderId, useOrderInfo } from 'entities/orders';
import { getOrder } from 'entities/orders/model/ordersThunk';
import { FC, useEffect, useState } from 'react';
import { usePaginationFilter } from 'shared/lib/pagination';
import { useAppDispatch } from 'shared/lib/store';
import { GridTable } from 'shared/ui/gridTable';
import { GridTableProps } from 'shared/ui/gridTable/types';

export const OrderGridTable: FC<
	Omit<
		GridTableProps,
		'onClickOnCard' | 'selectedRowId' | 'onScrollEnd' | 'isLoadingBottom'
	>
> = props => {
	const dispatch = useAppDispatch();
	const { loadMore, isLoading } = usePaginationFilter();
	const { open, close, setSelectedId, isOpen } = useOrderInfo();

	const [currentRowId, setCurrentRowId] = useState<number | undefined>(
		undefined,
	);

	const selectOrder = (id: number) => {
		dispatch(getOrder({ id }));
		open();
		setCurrentRowId(id);
		setSelectedId(id);
	};

	useEffect(() => {
		if (!isOpen) {
			setCurrentRowId(undefined);
			dispatch(deselectOrderId());
		}
	}, [isOpen, dispatch]);

	useEffect(() => {
		if (props.tableRows) {
			setCurrentRowId(undefined);
			close();
			dispatch(deselectOrderId());
		}
	}, [props.tableRows, dispatch, close]);

	return (
		<GridTable
			onClickOnCard={selectOrder}
			selectedRowId={currentRowId}
			onScrollEnd={loadMore}
			isLoadingBottom={isLoading}
			{...props}
		/>
	);
};
