import { Person } from 'entities/person';
import { FC } from 'react';
import { Flex } from 'shared/ui/flex';
import { Typography } from 'shared/ui/typography';
import { ButtonContainer, MarginRightAuto } from './styles';
import { ModalProvider } from 'shared/ui/modal';
import { PersonModalEdit } from './personModalEdit';
import { Truncate } from 'shared/ui/truncate';

interface PersonModalHeaderProps {
	person: Person | null;
	updatePersonBook?: boolean;
	updateOrder?: boolean;
}

export const PersonModalHeader: FC<PersonModalHeaderProps> = ({
	person,
	updatePersonBook,
	updateOrder,
}) => {
	return (
		<>
			{person && (
				<Flex $width="450px" $gap="15px" $alignItems="center">
					<ButtonContainer>
						<ModalProvider>
							<PersonModalEdit
								updatePersonBook={updatePersonBook}
								updateOrder={updateOrder}
							/>
						</ModalProvider>
					</ButtonContainer>

					<Truncate>
						<MarginRightAuto>
							<Typography
								isBold={true}
								truncate={true}
								mode={'h2'}
							>
								{person?.name}
							</Typography>
						</MarginRightAuto>
					</Truncate>
				</Flex>
			)}
		</>
	);
};
