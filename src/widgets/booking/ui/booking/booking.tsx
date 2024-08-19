import { Modal } from 'shared/ui/modal';
import { BasicCard } from 'shared/ui/cards/basicCard';
import { GridContainer } from './styles';
import { BookingSystem } from './BookingSystem';
import { PersonBookProvider } from 'entities/person';

export const Booking = () => {
	return (
		<Modal>
			<BasicCard isRoundedCorners={false} variant={'secondary'}>
				<GridContainer>
					<PersonBookProvider>
						<BookingSystem />
					</PersonBookProvider>
				</GridContainer>
			</BasicCard>
		</Modal>
	);
};
