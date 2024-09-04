import { Person } from 'entities/person';
import { FC } from 'react';
import { Flex } from 'shared/ui/flex';
import { Truncate } from 'shared/ui/truncate';
import { Typography } from 'shared/ui/typography';
import { NameContainer } from './styles';

interface OrderPersonProps {
	person: Person;
	textBold?: boolean;
}

export const OrderPerson: FC<OrderPersonProps> = ({
	person,
	textBold = false,
}) => {
	return (
		<Flex $direction="column" $cursor="pointer">
			<Truncate>
				<NameContainer>
					<Typography truncate={true} isBold={textBold}>
						{person.name}
					</Typography>
					<Typography truncate={true} isBold={textBold}>
						{person.phone}
					</Typography>
				</NameContainer>
			</Truncate>
		</Flex>
	);
};
