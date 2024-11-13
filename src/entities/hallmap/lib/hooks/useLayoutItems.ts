import { updateLayoutItem } from 'entities/hallmap/model/hallmapThunk';
import { Table } from 'shared/lib/core';
import { useAppDispatch } from 'shared/lib/store';
import { toast } from 'react-toastify';
import { useCallback } from 'react';

export const useLayoutItems = () => {
	const dispatch = useAppDispatch();

	const updateLayoutConfig = useCallback(
		async (table: Table) => {
			if (!table.layout) {
				return;
			}

			await dispatch(
				updateLayoutItem({
					id: table.layout.id,
					config: {
						x: table.element.attrs.x,
						y: table.element.attrs.y,
					},
				}),
			);

			toast.success(`Расположение стола ${table.name} изменено`);
		},
		[dispatch],
	);

	return {
		updateLayoutConfig,
	};
};
