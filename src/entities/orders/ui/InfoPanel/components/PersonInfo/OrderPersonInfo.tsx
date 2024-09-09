import { Typography, withTypographyContainer } from 'shared/ui/typography';
import { FC } from 'react';
import { OrderPersonInfoProps } from '../../types/props';
import { MarginBottom } from './styles';
import { OrderPersonNotes } from './OrderPersonNotes';
import { OrderTags } from '../OrderInfo/OrderTags';
import { Card } from 'shared/ui/cards/modalCard';
import { PenIconButton } from 'shared/ui/buttons/iconButtons/penButton';
import { formatPhoneNumber } from 'shared/lib/string';

const EnhancedTypography = withTypographyContainer(Typography);

export const OrderPersonInfo: FC<OrderPersonInfoProps> = ({ person }) => {
	return (
		<Card
			headerContent={'Контактная информация'}
			indentsCard={false}
			styles={{
				padding: '4px 12px',
				header: { height: '35px', padding: '8px 16px' },
				cardVariant: 'secondary',
			}}
			buttons={[<PenIconButton onClick={() => {}} />]}
		>
			<MarginBottom>
				<EnhancedTypography mode="small">
					Номер телефона
				</EnhancedTypography>
				<EnhancedTypography isBold={true}>
					{formatPhoneNumber(person.phone)}
				</EnhancedTypography>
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
		</Card>
	);
};
