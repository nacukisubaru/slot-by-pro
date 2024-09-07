import { Person } from 'entities/person';
import { FC } from 'react';
import { PersonButton } from 'shared/ui/buttons/iconButtons/personButton';
import { Flex } from 'shared/ui/flex';
import { Typography } from 'shared/ui/typography';
import { ButtonContainer, MarginRightAuto } from './styles';
import { ModalProvider } from 'shared/ui/modal';
import { PersonModalEdit } from './personModalEdit';
import { Truncate } from 'shared/ui/truncate';

interface PersonModalHeaderProps {
	person: Person | null;
}

export const PersonModalHeader: FC<PersonModalHeaderProps> = ({ person }) => {
	return (
		<>
			{person && (
				<Flex $width="450px" $gap="15px" $alignItems="center">
					<ButtonContainer>
						<PersonButton />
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

					<ButtonContainer>
						<ModalProvider>
							<PersonModalEdit />
						</ModalProvider>
					</ButtonContainer>
				</Flex>
			)}
		</>
	);
};
