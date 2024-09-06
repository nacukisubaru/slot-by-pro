import {
	PersonFieldsRowInfo,
	resetPersonDetail,
	selectPerson,
} from 'entities/person';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { ModalCard } from 'shared/ui/cards/modalCard';
import { PersonModalHeader } from './personModalHeader';
import { OrderTags } from 'entities/orders/ui/InfoPanel/components/OrderInfo/OrderTags';
import { OrderDashboard } from 'widgets/orderDashboard';
import { PersonVisitOrders } from 'features/orders/personVisitOrders';
import { FC, useEffect } from 'react';
import { getOrdersByPerson, OrderPersonNotes } from 'entities/orders';
import { Flex } from 'shared/ui/flex';
import { ButtonContained } from 'shared/ui/buttons/buttonContained';
import { ButtonText } from 'shared/ui/buttons/buttonText';
import { Content, MarginBottom, MarginTopAuto } from './styles';
import { useModal } from 'shared/lib/modal';

interface PersonModalCardProps {
	toBook: () => void;
}

export const PersonModalCard: FC<PersonModalCardProps> = ({ toBook }) => {
	const person = useAppSelector(selectPerson);
	const dispatch = useAppDispatch();
	const { closeModal } = useModal();

	useEffect(() => {
		if (person) {
			dispatch(getOrdersByPerson({ personId: person.id }));
		}
	}, [person, dispatch]);

	const book = () => {
		closeModal();
		toBook();
	};

	const onCloseModal = () => {
		closeModal();
		dispatch(resetPersonDetail());
	};

	return (
		<ModalCard
			headerContent={<PersonModalHeader person={person} />}
			styles={{ width: '828px' }}
			indentsCard={false}
			onClose={onCloseModal}
		>
			<OrderDashboard
				marginLeft={false}
				includeOrderDetailButtons={false}
				includePenButtonInOrderDetail={false}
				maxHeightOrderDetail={'80vh'}
			>
				<Content>
					<MarginBottom>
						<PersonFieldsRowInfo person={person} />
					</MarginBottom>

					<MarginBottom>
						{person && person?.tags?.length > 0 && (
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

					<MarginTopAuto>
						<Flex $justify="center" $direction="column" $gap="10px">
							<ButtonContained onClick={book}>
								Забронировать
							</ButtonContained>
							<ButtonText color={'danger'} onClick={onCloseModal}>
								Отменить
							</ButtonText>
						</Flex>
					</MarginTopAuto>
				</Content>
			</OrderDashboard>
		</ModalCard>
	);
};
