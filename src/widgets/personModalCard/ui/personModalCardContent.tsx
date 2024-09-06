import { Person, PersonFieldsRowInfo } from 'entities/person';

import { OrderTags } from 'entities/orders/ui/InfoPanel/components/OrderInfo/OrderTags';
import { OrderDashboard } from 'widgets/orderDashboard';
import { PersonVisitOrders } from 'features/orders/personVisitOrders';
import { FC } from 'react';
import { OrderPersonNotes } from 'entities/orders';
import { Flex } from 'shared/ui/flex';
import { ButtonContained } from 'shared/ui/buttons/buttonContained';
import { ButtonText } from 'shared/ui/buttons/buttonText';
import { ButtonsContainer, Content, MarginBottom } from './styles';
import { WithPreloaderHOC } from 'shared/ui/spinner';

interface PersonModalCardContentProps extends WithPreloaderHOC {
	person: Person | null;
	book: () => void;
	onCloseModal: () => void;
}

export const PersonModalCardContent: FC<PersonModalCardContentProps> = ({
	person,
	book,
	onCloseModal,
}) => {
	return (
		<OrderDashboard
			marginLeft={false}
			includeOrderDetailButtons={false}
			includePenButtonInOrderDetail={false}
			includeContactInfo={false}
			maxHeightOrderDetail={'80vh'}
			placeholder="Нажмите на визит который вас интересует, 
			чтобы вы смогли увидеть полную информацию"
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
							title="Теги"
						/>
					)}
				</MarginBottom>

				<MarginBottom>
					<OrderPersonNotes
						person={person}
						variant={'default'}
						title="Комментарий"
					/>
				</MarginBottom>

				<MarginBottom>
					<PersonVisitOrders title="История визитов" />
				</MarginBottom>

				<ButtonsContainer>
					<Flex $justify="center" $direction="column" $gap="10px">
						<ButtonContained onClick={book}>
							Новое бронирование
						</ButtonContained>
						<ButtonText color={'danger'} onClick={onCloseModal}>
							Отменить
						</ButtonText>
					</Flex>
				</ButtonsContainer>
			</Content>
		</OrderDashboard>
	);
};
