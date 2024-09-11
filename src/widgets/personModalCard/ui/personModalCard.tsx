import {
	resetPersonDetail,
	selectPerson,
	selectPersonError,
	selectPersonLoader,
} from 'entities/person';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { ModalCard } from 'shared/ui/cards/modalCard';
import { PersonModalHeader } from './personModalHeader';
import { FC, useEffect } from 'react';
import { getOrdersByPerson, selectOrderDetail } from 'entities/orders';
import { useModal } from 'shared/lib/modal';
import { withPreloader } from 'shared/ui/spinner';
import { PersonModalCardContent } from './personModalCardContent';
import { OrderDashboard } from 'widgets/orderDashboard';
import { ModalProvider } from 'shared/ui/modal';

const PersonModalContent = withPreloader(PersonModalCardContent);

interface PersonModalCardProps {
	hideBookingBtn?: boolean;
	resetPersonAfterClose?: boolean;
}

export const PersonModalCard: FC<PersonModalCardProps> = ({
	hideBookingBtn = false,
	resetPersonAfterClose = true,
}) => {
	const person = useAppSelector(selectPerson);
	const isLoading = useAppSelector(selectPersonLoader);
	const personError = useAppSelector(selectPersonError);
	const order = useAppSelector(selectOrderDetail);

	const dispatch = useAppDispatch();
	const { closeModal } = useModal();

	useEffect(() => {
		if (person) {
			dispatch(getOrdersByPerson({ person: person.id }));
		}
	}, [person, dispatch]);

	const onCloseModal = () => {
		closeModal();
		if (resetPersonAfterClose) {
			dispatch(resetPersonDetail());
		}
	};

	return (
		<ModalCard
			headerContent={<PersonModalHeader person={person} />}
			styles={{ width: '828px' }}
			indentsCard={false}
			onClose={onCloseModal}
		>
			<ModalProvider>
				<OrderDashboard
					marginLeft={false}
					includeOrderDetailButtons={false}
					includePenButtonInOrderDetail={
						order && order?.status === 'appointed' ? true : false
					}
					includeCloseButtonInOrderDetail={false}
					includeContactInfo={false}
					maxHeightOrderDetail={'80vh'}
					placeholder="Нажмите на визит который вас интересует, 
						чтобы вы смогли увидеть полную информацию"
					orderIsVisit={true}
					fetchDataAfterBooking={false}
				>
					<PersonModalContent
						isLoading={isLoading}
						person={person}
						onCloseModal={onCloseModal}
						error={personError}
						hideBookingBtn={hideBookingBtn}
					/>
				</OrderDashboard>
			</ModalProvider>
		</ModalCard>
	);
};
