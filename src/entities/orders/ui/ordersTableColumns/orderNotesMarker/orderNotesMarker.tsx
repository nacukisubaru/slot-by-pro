import { Order } from 'entities/orders/model/types';
import { FC } from 'react';
import { Flex } from 'shared/ui/flex';
import { MessageIcon } from 'shared/ui/icons/message';
import { NotesContainer, NotesTooltip } from './styles';

export const OrderNotesMarker: FC<{ order: Order }> = ({ order }) => {

	return (
		<Flex $justify="flex-end" $cursor="pointer">
			<NotesContainer>
				{order.notes.length > 0 || order.person.notes.length > 0 ? (
					<>
						<NotesTooltip>
							{order.notes || order.person.notes}

							<svg style={{ position: 'absolute', bottom: '-8px', right: '16px' }} width="15" height="13" viewBox="0 0 15 13" fill="none" xmlns="http://www.w3.org/2000/svg">
								<path d="M9.23205 12C8.46225 13.3333 6.53775 13.3333 5.76795 12L1.00481 3.75C0.23501 2.41667 1.19726 0.75 2.73686 0.75L12.2631 0.75C13.8027 0.75 14.765 2.41667 13.9952 3.75L9.23205 12Z" fill="#A1AAC6"/>
							</svg>
						</NotesTooltip>
						<MessageIcon />
					</>
				) : <></>}
			</NotesContainer>
		</Flex>
	);
};
