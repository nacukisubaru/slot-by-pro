import { PersonFieldsRowInfo, selectPerson } from 'entities/person';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { ModalCard } from 'shared/ui/cards/modalCard';
import { PersonModalHeader } from './personModalHeader';
import { OrderTags } from 'entities/orders/ui/InfoPanel/components/OrderInfo/OrderTags';
import { OrderDashboard } from 'widgets/orderDashboard';
import { PersonVisitOrders } from 'features/orders/personVisitOrders';
import { useEffect } from 'react';
import { getOrdersByPerson, OrderPersonNotes } from 'entities/orders';
import { Flex } from 'shared/ui/flex';
import { ButtonContained } from 'shared/ui/buttons/buttonContained';
import { ButtonText } from 'shared/ui/buttons/buttonText';
import { MarginBottom } from './styles';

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
			<OrderDashboard
				marginLeft={false}
				includeOrderDetailButtons={false}
			>
				<MarginBottom>
					<PersonFieldsRowInfo person={person} />
				</MarginBottom>

				<MarginBottom>
					{person && person.tags && (
						<OrderTags
							tags={person.tags}
							forOrder={false}
							title="Теги к карточке гостя"
						/>
					)}
				</MarginBottom>

				<MarginBottom>
					<PersonVisitOrders title="История визитов" />
				</MarginBottom>

				<MarginBottom>
					<OrderPersonNotes
						person={person}
						variant={'default'}
						title="Комментарий к карточке гостя"
					/>
				</MarginBottom>

				<div>
					<Flex $justify="center" $direction="column" $gap="10px">
						<ButtonContained onClick={() => {}}>
							Забронировать
						</ButtonContained>
						<ButtonText color={'danger'}>Отменить</ButtonText>
					</Flex>
				</div>
			</OrderDashboard>
		</ModalCard>
	);
};
