import { Person } from 'entities/person';
import { FC } from 'react';
import { PenIconButton } from 'shared/ui/buttons/iconButtons/penButton';
import { PersonButton } from 'shared/ui/buttons/iconButtons/personButton';
import { Flex } from 'shared/ui/flex';
import { Typography } from 'shared/ui/typography';
import { MarginRightAuto } from './styles';

interface PersonModalHeaderProps {
	person: Person | null;
}

export const PersonModalHeader: FC<PersonModalHeaderProps> = ({ person }) => {
	return (
		<>
			{person && (
				<Flex $width="450px" $gap="15px" $alignItems="center">
					<PersonButton />
					<MarginRightAuto>
						<Typography isBold={true} mode={'h2'}>
							{person?.name}
						</Typography>
					</MarginRightAuto>
					<PenIconButton onClick={() => {}} backgroundMain={true} />
				</Flex>
			)}
		</>
	);
};
