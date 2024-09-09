import { Person, PersonFieldsRowInfo } from 'entities/person';
import { OrderTags } from 'entities/orders/ui/InfoPanel/components/OrderInfo/OrderTags';
import { PersonVisitOrders } from 'features/orders/personVisitOrders';
import { FC } from 'react';
import { OrderPersonNotes, resetOrderDetail } from 'entities/orders';
import { Flex } from 'shared/ui/flex';
import { ButtonContained } from 'shared/ui/buttons/buttonContained';
import { ButtonText } from 'shared/ui/buttons/buttonText';
import { ButtonsContainer, Container, Content, MarginBottom } from './styles';
import { WithPreloaderHOC } from 'shared/ui/spinner';
import { useModal } from 'shared/lib/modal';
import { useAppDispatch } from 'shared/lib/store';

interface PersonModalCardContentProps extends WithPreloaderHOC {
	person: Person | null;
	onCloseModal: () => void;
}

export const PersonModalCardContent: FC<PersonModalCardContentProps> = ({
	person,
	onCloseModal,
}) => {
	const { openModal } = useModal();
	const dispatch = useAppDispatch();

	const openBook = async () => {
		await dispatch(resetOrderDetail());
		openModal();
	};

	return (
		<>
			<Content>
				<Container>
					<PersonFieldsRowInfo person={person} />
				</Container>

				<Container>
					<OrderTags
						tags={person?.tags || []}
						forOrder={false}
						title="Теги"
						textTagPointer={true}
						outputDashInsteadTags={true}
					/>
				</Container>

				<Container>
					<OrderPersonNotes
						person={person}
						variant={'default'}
						title="Комментарий"
						outputDashInsteadNotes={true}
					/>
				</Container>

				<MarginBottom>
					<PersonVisitOrders title="История визитов" />
				</MarginBottom>
			</Content>
			<ButtonsContainer>
				<Flex $justify="center" $direction="column" $gap="10px">
					<ButtonContained onClick={openBook}>
						Новое бронирование
					</ButtonContained>
					<ButtonText color={'danger'} onClick={onCloseModal}>
						Отменить
					</ButtonText>
				</Flex>
			</ButtonsContainer>
		</>
	);
};
