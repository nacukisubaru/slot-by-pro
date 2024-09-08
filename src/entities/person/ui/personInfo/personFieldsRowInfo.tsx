import { Person } from 'entities/person/model/types';
import { FC } from 'react';
import { formatPhoneNumber } from 'shared/lib/string';
import { InfoFieldCard } from 'shared/ui/cards/infoFieldCard';
import { Flex } from 'shared/ui/flex';
import { Typography } from 'shared/ui/typography';

export const PersonFieldsRowInfo: FC<{ person?: Person | null }> = ({
	person,
}) => {
	return (
		<Flex $gap="8px">
			{person && (
				<>
					<InfoFieldCard
						title="Телефон"
						variant={'default'}
						styles={{ padding: '8px 25px' }}
					>
						{person.phone ? (
							<Typography>
								{formatPhoneNumber(person.phone)}
							</Typography>
						) : (
							<Typography>—</Typography>
						)}
					</InfoFieldCard>

					<InfoFieldCard
						title="Кол-во визитов"
						variant={'default'}
						styles={{ textAlign: 'center' }}
					>
						{person.visits > 0 ? (
							<Typography>{person.visits}</Typography>
						) : (
							<Typography>—</Typography>
						)}
					</InfoFieldCard>
					<InfoFieldCard
						title="Кол-во отмен"
						variant={'default'}
						styles={{ textAlign: 'center' }}
					>
						{person.cancelled > 0 ? (
							<Typography>{person.cancelled}</Typography>
						) : (
							<Typography>—</Typography>
						)}
					</InfoFieldCard>
				</>
			)}
		</Flex>
	);
};
