import { selectPerson } from 'entities/person';
import { useAppSelector } from 'shared/lib/store';
import { ModalCard } from 'shared/ui/cards/modalCard';
import { PersonModalHeader } from './personModalHeader';
import { OrderTags } from 'entities/orders/ui/InfoPanel/components/OrderInfo/OrderTags';
import { OrderDashboard } from 'widgets/orderDashboard';

export const PersonModalCard = () => {
	const person = useAppSelector(selectPerson);

	return (
		<ModalCard
			headerContent={<PersonModalHeader person={person} />}
			styles={{ width: '828px', height: '889px' }}
			indentsCard={false}
		>
			<OrderDashboard marginLeft={false}>
				{person && person.tags && (
					<OrderTags
						tags={person.tags}
						forOrder={false}
						title="Теги к карточке гостя"
					/>
				)}
			</OrderDashboard>
		</ModalCard>
	);
};
