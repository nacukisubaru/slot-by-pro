import { Typography, withTypographyContainer } from 'shared/ui/typography';
import { MarginBottom } from './styles';
import { OrderPersonNotes } from './OrderPersonNotes';
import { OrderTags } from '../OrderInfo/OrderTags';
import { formatPhoneNumber } from 'shared/lib/string';
import { PersonData } from 'entities/person';
import { FC } from 'react';

const EnhancedTypography = withTypographyContainer(Typography);

interface OrderPersonInfoContentProps {
	person: PersonData;
}

export const OrderPersonInfoContent: FC<OrderPersonInfoContentProps> = ({
	person,
}) => {
	return (
		<>
			<MarginBottom>
				<EnhancedTypography mode="small">
					Номер телефона
				</EnhancedTypography>
				{person.phone ? (
					<EnhancedTypography isBold={true}>
						{formatPhoneNumber(person.phone)}
					</EnhancedTypography>
				) : (
					<Typography style={{ marginLeft: '12px' }}>—</Typography>
				)}
			</MarginBottom>

			<MarginBottom>
				<EnhancedTypography mode="small">Имя</EnhancedTypography>
				<EnhancedTypography isBold={true}>
					{person.name}
				</EnhancedTypography>
			</MarginBottom>

			<MarginBottom>
				<OrderPersonNotes
					person={person}
					variant={'transparent'}
					padding="0px 10px"
				/>
			</MarginBottom>

			{person.tags && person.tags.length > 0 && (
				<OrderTags tags={person.tags} forOrder={false} />
			)}
		</>
	);
};
