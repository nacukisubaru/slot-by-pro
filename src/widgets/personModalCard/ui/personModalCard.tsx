import { PersonFieldsRowInfo, selectPerson } from 'entities/person';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { ModalCard } from 'shared/ui/cards/modalCard';
import { PersonModalHeader } from './personModalHeader';
import { OrderTags } from 'entities/orders/ui/InfoPanel/components/OrderInfo/OrderTags';
import { OrderDashboard } from 'widgets/orderDashboard';
import { PersonVisitOrders } from 'features/orders/personVisitOrders';
import { useEffect } from 'react';
import { getOrdersByPerson, OrderPersonNotes } from 'entities/orders';

export const PersonModalCard = () => {
	const person = useAppSelector(selectPerson);
	const dispatch = useAppDispatch();

	useEffect(() => {
		if (person) {
			dispatch(getOrdersByPerson({ personId: person.id }));
		}
	}, [person, dispatch]);

	return (
		<ModalCard
			headerContent={<PersonModalHeader person={person} />}
			styles={{ width: '828px', height: '889px' }}
			indentsCard={false}
		>
			<PersonFieldsRowInfo person={person} />
			<OrderDashboard marginLeft={false}>
				{person && person.tags && (
					<OrderTags
						tags={person.tags}
						forOrder={false}
						title="Теги к карточке гостя"
					/>
				)}

				<PersonVisitOrders title="История визитов" />

				<OrderPersonNotes
					person={person}
					variant={'default'}
					title="Комментарий к карточке гостя"
				/>
			</OrderDashboard>
		</ModalCard>
	);
};
